import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, formatApiError } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_legal-shield-partner/artifacts/xszunn0b_image.png";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("lsp_admin_token", data.token);
      localStorage.setItem("lsp_admin_user", JSON.stringify(data.user));
      nav("/admin");
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1128] text-[#F9F8F6] p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <img src={LOGO_URL} alt="LSP" className="h-16 mx-auto bg-[#F9F8F6] p-2" />
          <p className="eyebrow text-[#D4AF37] mt-6">Admin Portal</p>
          <h1 className="font-serif-lsp text-4xl mt-2">Sign in</h1>
        </div>
        <form onSubmit={submit} className="space-y-6 bg-[#F9F8F6] p-8 md:p-10 text-[#0A1128]">
          <div>
            <Label className="eyebrow text-[#1A2547]/70 mb-2 block">Email</Label>
            <Input
              data-testid={ADMIN.loginEmail}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/30 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
            />
          </div>
          <div>
            <Label className="eyebrow text-[#1A2547]/70 mb-2 block">Password</Label>
            <Input
              data-testid={ADMIN.loginPassword}
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/30 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
            />
          </div>
          {error && (
            <p data-testid={ADMIN.loginError} className="text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            data-testid={ADMIN.loginSubmit}
            disabled={busy}
            className="w-full py-4 bg-[#1A2547] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#0A1128] transition-colors text-xs tracking-[0.25em] uppercase font-semibold disabled:opacity-60"
          >
            {busy ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
