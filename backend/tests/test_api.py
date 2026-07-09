"""Backend API tests for Legal Shield Partners."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://legal-shield-partner.preview.emergentagent.com").rstrip("/")
ADMIN_EMAIL = "admin@legalshieldpartners.in"
ADMIN_PASSWORD = "LSP@Admin2026"


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="session")
def admin_token(session):
    r = session.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert r.status_code == 200, f"Login failed: {r.status_code} {r.text}"
    data = r.json()
    assert "token" in data and "user" in data
    assert data["user"]["email"] == ADMIN_EMAIL
    assert data["user"]["role"] == "admin"
    return data["token"]


@pytest.fixture(scope="session")
def auth_headers(admin_token):
    return {"Authorization": f"Bearer {admin_token}", "Content-Type": "application/json"}


# ---------- Health ----------
def test_health(session):
    r = session.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("ok") is True


# ---------- Public Query Submission ----------
def test_submit_query_success(session):
    payload = {
        "name": "TEST_User",
        "email": "test_user@example.com",
        "phone": "+919999999999",
        "practice_area": "Corporate Law",
        "subject": "TEST_subject",
        "message": "This is a TEST_ query message body.",
    }
    r = session.post(f"{BASE_URL}/api/queries", json=payload)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["status"] == "new"
    assert "id" in data
    assert data["email"] == payload["email"]
    pytest.test_query_id = data["id"]


def test_submit_query_invalid_email(session):
    r = session.post(f"{BASE_URL}/api/queries", json={
        "name": "TEST_x", "email": "notanemail", "phone": "12345678",
        "practice_area": "X", "subject": "yy", "message": "hello",
    })
    assert r.status_code == 422


def test_submit_query_missing_fields(session):
    r = session.post(f"{BASE_URL}/api/queries", json={"name": "x"})
    assert r.status_code == 422


# ---------- Auth ----------
def test_login_wrong_password(session):
    r = session.post(f"{BASE_URL}/api/auth/login", json={"email": ADMIN_EMAIL, "password": "wrong"})
    assert r.status_code == 401


def test_me_with_token(session, auth_headers):
    r = session.get(f"{BASE_URL}/api/auth/me", headers=auth_headers)
    assert r.status_code == 200
    assert r.json()["email"] == ADMIN_EMAIL


def test_me_without_token(session):
    r = session.get(f"{BASE_URL}/api/auth/me")
    assert r.status_code == 401


# ---------- Admin endpoints ----------
def test_admin_list_queries(session, auth_headers):
    r = session.get(f"{BASE_URL}/api/admin/queries", headers=auth_headers)
    assert r.status_code == 200
    arr = r.json()
    assert isinstance(arr, list)
    # ensure most recent first
    if len(arr) >= 2:
        assert arr[0]["created_at"] >= arr[-1]["created_at"]


def test_admin_list_filter_status(session, auth_headers):
    r = session.get(f"{BASE_URL}/api/admin/queries?status=new", headers=auth_headers)
    assert r.status_code == 200
    for q in r.json():
        assert q["status"] == "new"


def test_admin_stats(session, auth_headers):
    r = session.get(f"{BASE_URL}/api/admin/stats", headers=auth_headers)
    assert r.status_code == 200
    data = r.json()
    for k in ["total", "new", "in_progress", "resolved", "archived"]:
        assert k in data and isinstance(data[k], int)


def test_admin_update_status_and_persist(session, auth_headers):
    qid = getattr(pytest, "test_query_id", None)
    assert qid, "Submit-query test must run first"
    # Invalid status
    bad = session.patch(f"{BASE_URL}/api/admin/queries/{qid}/status",
                       headers=auth_headers, json={"status": "weird"})
    assert bad.status_code == 422

    # Valid update
    r = session.patch(f"{BASE_URL}/api/admin/queries/{qid}/status",
                      headers=auth_headers, json={"status": "in_progress"})
    assert r.status_code == 200, r.text
    assert r.json()["status"] == "in_progress"

    # Verify via list
    g = session.get(f"{BASE_URL}/api/admin/queries", headers=auth_headers)
    match = [x for x in g.json() if x["id"] == qid]
    assert match and match[0]["status"] == "in_progress"


def test_admin_delete_and_verify(session, auth_headers):
    qid = getattr(pytest, "test_query_id", None)
    assert qid, "Submit-query test must run first"
    r = session.delete(f"{BASE_URL}/api/admin/queries/{qid}", headers=auth_headers)
    assert r.status_code == 200
    g = session.get(f"{BASE_URL}/api/admin/queries", headers=auth_headers)
    assert all(x["id"] != qid for x in g.json())
    # Second delete -> 404
    r2 = session.delete(f"{BASE_URL}/api/admin/queries/{qid}", headers=auth_headers)
    assert r2.status_code == 404
