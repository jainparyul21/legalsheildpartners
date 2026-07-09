from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import uuid
import logging
from datetime import datetime, timezone, timedelta
from typing import List, Optional, Literal

import bcrypt
import jwt
from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, EmailStr, ConfigDict


# ---------- DB ----------
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

JWT_SECRET = os.environ["JWT_SECRET"]
JWT_ALGORITHM = "HS256"
JWT_TTL_HOURS = 24

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)


# ---------- Helpers ----------
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_TTL_HOURS),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


bearer_scheme = HTTPBearer(auto_error=False)


async def get_current_admin(
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer_scheme),
) -> dict:
    if not creds or not creds.credentials:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(creds.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

    user = await db.users.find_one({"id": payload.get("sub")}, {"_id": 0, "password_hash": 0})
    if not user or user.get("role") != "admin":
        raise HTTPException(status_code=401, detail="Not authorized")
    return user


# ---------- Models ----------
class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: EmailStr
    name: str
    role: str


class LoginOut(BaseModel):
    token: str
    user: UserOut


class QueryIn(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=24)
    practice_area: str = Field(min_length=2, max_length=80)
    subject: str = Field(min_length=2, max_length=200)
    message: str = Field(min_length=5, max_length=4000)


QueryStatus = Literal["new", "in_progress", "resolved", "archived"]


class QueryOut(BaseModel):
    id: str
    name: str
    email: EmailStr
    phone: str
    practice_area: str
    subject: str
    message: str
    status: QueryStatus
    created_at: str


class StatusUpdate(BaseModel):
    status: QueryStatus


# ---------- App ----------
app = FastAPI(title="Legal Shield Partners API")
api = APIRouter(prefix="/api")


@app.on_event("startup")
async def startup() -> None:
    # Indexes
    await db.users.create_index("email", unique=True)
    await db.queries.create_index([("created_at", -1)])
    # Seed admin
    admin_email = os.environ["ADMIN_EMAIL"].lower()
    admin_password = os.environ["ADMIN_PASSWORD"]
    existing = await db.users.find_one({"email": admin_email})
    if existing is None:
        await db.users.insert_one(
            {
                "id": str(uuid.uuid4()),
                "email": admin_email,
                "password_hash": hash_password(admin_password),
                "name": "LSP Admin",
                "role": "admin",
                "created_at": datetime.now(timezone.utc).isoformat(),
            }
        )
        logger.info("Seeded admin user: %s", admin_email)
    elif not verify_password(admin_password, existing["password_hash"]):
        await db.users.update_one(
            {"email": admin_email},
            {"$set": {"password_hash": hash_password(admin_password)}},
        )
        logger.info("Refreshed admin password hash")


@app.on_event("shutdown")
async def shutdown() -> None:
    client.close()


# ---------- Public ----------
@api.get("/")
async def root():
    return {"name": "Legal Shield Partners API", "ok": True}


@api.post("/queries", response_model=QueryOut, status_code=201)
async def submit_query(payload: QueryIn):
    doc = {
        "id": str(uuid.uuid4()),
        "name": payload.name.strip(),
        "email": payload.email.lower().strip(),
        "phone": payload.phone.strip(),
        "practice_area": payload.practice_area.strip(),
        "subject": payload.subject.strip(),
        "message": payload.message.strip(),
        "status": "new",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.queries.insert_one(doc)
    doc.pop("_id", None)
    return doc


# ---------- Auth ----------
@api.post("/auth/login", response_model=LoginOut)
async def login(payload: LoginIn):
    email = payload.email.lower().strip()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(user["id"], user["email"])
    return LoginOut(
        token=token,
        user=UserOut(id=user["id"], email=user["email"], name=user["name"], role=user["role"]),
    )


@api.get("/auth/me", response_model=UserOut)
async def me(current=Depends(get_current_admin)):
    return UserOut(**current)


# ---------- Admin ----------
@api.get("/admin/queries", response_model=List[QueryOut])
async def list_queries(
    status: Optional[QueryStatus] = None,
    current=Depends(get_current_admin),
):
    q = {} if status is None else {"status": status}
    cursor = db.queries.find(q, {"_id": 0}).sort("created_at", -1)
    return await cursor.to_list(length=1000)


@api.patch("/admin/queries/{query_id}/status", response_model=QueryOut)
async def update_status(query_id: str, payload: StatusUpdate, current=Depends(get_current_admin)):
    result = await db.queries.find_one_and_update(
        {"id": query_id},
        {"$set": {"status": payload.status}},
        return_document=True,
        projection={"_id": 0},
    )
    if not result:
        raise HTTPException(status_code=404, detail="Query not found")
    return result


@api.delete("/admin/queries/{query_id}")
async def delete_query(query_id: str, current=Depends(get_current_admin)):
    res = await db.queries.delete_one({"id": query_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Query not found")
    return {"ok": True}


@api.get("/admin/stats")
async def admin_stats(current=Depends(get_current_admin)):
    total = await db.queries.count_documents({})
    new = await db.queries.count_documents({"status": "new"})
    in_progress = await db.queries.count_documents({"status": "in_progress"})
    resolved = await db.queries.count_documents({"status": "resolved"})
    archived = await db.queries.count_documents({"status": "archived"})
    return {
        "total": total,
        "new": new,
        "in_progress": in_progress,
        "resolved": resolved,
        "archived": archived,
    }


app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)
