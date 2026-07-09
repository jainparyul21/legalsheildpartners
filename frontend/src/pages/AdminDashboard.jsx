import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { api, formatApiError } from "@/lib/api";
import { ADMIN } from "@/constants/testIds";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogOut, Trash2, Mail, Phone, Filter } from "lucide-react";

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_legal-shield-partner/artifacts/xszunn0b_image.png";

const statusColor = {
  new: "bg-[#D4AF37] text-[#0A1128]",
  in_progress: "bg-[#1A2547] text-[#F9F8F6]",
  resolved: "bg-emerald-700 text-white",
  archived: "bg-[#475569] text-white",
};

export default function AdminDashboard() {
  const nav = useNavigate();
  const [queries, setQueries] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, in_progress: 0, resolved: 0, archived: 0 });
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [q, s] = await Promise.all([
        api.get("/admin/queries", { params: filter === "all" ? {} : { status: filter } }),
        api.get("/admin/stats"),
      ]);
      setQueries(q.data);
      setStats(s.data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem("lsp_admin_token");
        nav("/admin/login");
        return;
      }
      toast.error(formatApiError(err));
    } finally {
      setLoading(false);
    }
  }, [filter, nav]);

  useEffect(() => {
    if (!localStorage.getItem("lsp_admin_token")) {
      nav("/admin/login");
      return;
    }
    fetchAll();
  }, [fetchAll, nav]);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/queries/${id}/status`, { status });
      toast.success("Status updated.");
      fetchAll();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const removeQuery = async (id) => {
    if (!window.confirm("Delete this query? This cannot be undone.")) return;
    try {
      await api.delete(`/admin/queries/${id}`);
      toast.success("Deleted.");
      if (selected?.id === id) setSelected(null);
      fetchAll();
    } catch (err) {
      toast.error(formatApiError(err));
    }
  };

  const logout = () => {
    localStorage.removeItem("lsp_admin_token");
    localStorage.removeItem("lsp_admin_user");
    nav("/admin/login");
  };

  return (
    <div data-testid={ADMIN.dashboard} className="min-h-screen bg-[#F9F8F6] text-[#0A1128]">
      <header className="bg-[#0A1128] text-[#F9F8F6] py-4 px-6 md:px-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={LOGO_URL} alt="LSP" className="h-10 bg-[#F9F8F6] p-1" />
          <div>
            <p className="eyebrow text-[#D4AF37]">Admin</p>
            <p className="font-serif-lsp text-xl leading-none">Query Submissions</p>
          </div>
        </div>
        <button
          data-testid={ADMIN.logout}
          onClick={logout}
          className="text-xs tracking-[0.25em] uppercase font-semibold flex items-center gap-2 text-[#F9F8F6]/80 hover:text-[#D4AF37]"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 grid grid-cols-2 md:grid-cols-5 gap-px bg-[#1A2547]/15">
        {[
          { k: "Total", v: stats.total, id: ADMIN.statTotal, tone: "text-[#0A1128]" },
          { k: "New", v: stats.new, id: ADMIN.statNew, tone: "text-[#D4AF37]" },
          { k: "In Progress", v: stats.in_progress, id: ADMIN.statInProgress, tone: "text-[#1A2547]" },
          { k: "Resolved", v: stats.resolved, id: ADMIN.statResolved, tone: "text-emerald-700" },
          { k: "Archived", v: stats.archived, tone: "text-[#475569]" },
        ].map((s, i) => (
          <div key={i} className="bg-[#F9F8F6] p-6" data-testid={s.id}>
            <p className="eyebrow text-[#1A2547]/60">{s.k}</p>
            <p className={`font-serif-lsp text-5xl mt-2 ${s.tone}`}>{s.v}</p>
          </div>
        ))}
      </section>

      {/* Toolbar */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10 flex items-center justify-between">
        <h2 className="font-serif-lsp text-3xl">All submissions</h2>
        <div className="flex items-center gap-3">
          <Filter className="w-4 h-4 text-[#1A2547]/60" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger data-testid={ADMIN.filterStatus} className="w-48 rounded-none">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      {/* Table */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-6 pb-20">
        <div className="border border-[#1A2547]/15 bg-white overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#1A2547] text-[#F9F8F6] text-left">
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Date</th>
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Name</th>
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Contact</th>
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Practice</th>
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Subject</th>
                <th className="px-4 py-3 font-medium tracking-wider text-xs uppercase">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-[#475569]">
                    Loading…
                  </td>
                </tr>
              )}
              {!loading && queries.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-16 text-[#475569]">
                    No submissions yet.
                  </td>
                </tr>
              )}
              {!loading &&
                queries.map((q) => (
                  <tr
                    key={q.id}
                    data-testid={ADMIN.row(q.id)}
                    className="border-t border-[#1A2547]/10 hover:bg-[#F9F8F6] cursor-pointer"
                    onClick={() => setSelected(q)}
                  >
                    <td className="px-4 py-3 text-[#475569] whitespace-nowrap">
                      {new Date(q.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-medium">{q.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col text-xs text-[#475569]">
                        <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{q.email}</span>
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{q.phone}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#475569]">{q.practice_area}</td>
                    <td className="px-4 py-3 max-w-[260px] truncate">{q.subject}</td>
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <Select
                        value={q.status}
                        onValueChange={(v) => updateStatus(q.id, v)}
                      >
                        <SelectTrigger
                          data-testid={ADMIN.statusSelect(q.id)}
                          className={`rounded-none w-36 text-xs font-semibold tracking-wider uppercase border-0 ${statusColor[q.status]}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="in_progress">In Progress</SelectItem>
                          <SelectItem value="resolved">Resolved</SelectItem>
                          <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <button
                        data-testid={ADMIN.deleteBtn(q.id)}
                        onClick={() => removeQuery(q.id)}
                        className="text-[#475569] hover:text-red-600"
                        aria-label="delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-[#0A1128]/70 flex justify-end" onClick={() => setSelected(null)}>
          <div className="bg-white w-full max-w-xl h-full overflow-y-auto p-8 md:p-10" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow text-[#D4AF37]">Submission</p>
            <h3 className="font-serif-lsp text-3xl mt-2">{selected.subject}</h3>
            <p className="text-sm text-[#475569] mt-1">{new Date(selected.created_at).toLocaleString()}</p>
            <div className="h-px w-12 bg-[#D4AF37] my-6" />
            <dl className="space-y-4 text-sm">
              <Row label="Name" value={selected.name} />
              <Row label="Email" value={selected.email} />
              <Row label="Phone" value={selected.phone} />
              <Row label="Practice Area" value={selected.practice_area} />
              <Row label="Status" value={selected.status} />
            </dl>
            <div className="mt-8">
              <p className="eyebrow text-[#1A2547]/60 mb-2">Message</p>
              <p className="text-[#0A1128] whitespace-pre-wrap leading-relaxed">{selected.message}</p>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="mt-10 px-6 py-3 border border-[#1A2547] text-[#1A2547] hover:bg-[#1A2547] hover:text-white text-xs tracking-[0.25em] uppercase font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex">
      <dt className="w-32 eyebrow text-[#1A2547]/60">{label}</dt>
      <dd className="flex-1 text-[#0A1128]">{value}</dd>
    </div>
  );
}
