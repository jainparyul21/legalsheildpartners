import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { api, formatApiError } from "@/lib/api";
import { QUERY } from "@/constants/testIds";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const practiceOptions = [
  "Civil, Criminal & Commercial Litigation",
  "Banking & Finance",
  "Corporate Advisory & Capital Markets",
  "Government Tendering & Contracts",
  "Employment & POSH Advisory",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    practice_area: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post("/queries", form);
      setDone(true);
      toast.success("Your query has been received. A partner will revert within one business day.");
      setForm({ name: "", email: "", phone: "", practice_area: "", subject: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
      <p className="eyebrow text-[#1A2547]/60">Contact</p>
      <h1 className="font-serif-lsp text-5xl md:text-6xl lg:text-7xl text-[#0A1128] mt-4 leading-[0.95] max-w-4xl">
        Tell us about your matter.
      </h1>
      <div className="h-px w-20 bg-[#D4AF37] my-10" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <aside className="lg:col-span-4">
          <p className="text-[#475569] leading-relaxed">
            Every consultation is reviewed by a partner. Share the essentials below and a member of our team will revert within one business day.
          </p>
          <div className="mt-10 space-y-6">
            <Detail icon={MapPin} title="Head Office" body={"R-501, Basement, New Rajinder Nagar,\nNew Delhi – 110060"} />
            <Detail icon={MapPin} title="Branch Office" body={"J-423, New Rajinder Nagar,\nNew Delhi – 110060"} />
            <Detail icon={Phone} title="Telephone" body={"+91 98108 11211\n+91 88004 94716"} />
            <Detail icon={Mail} title="Email" body="legalshieldpartners501@gmail.com" />
          </div>
        </aside>

        <div className="lg:col-span-8">
          {done ? (
            <div
              data-testid={QUERY.success}
              className="border border-[#D4AF37] bg-[#FFFFFF] p-10 md:p-14"
            >
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" strokeWidth={1.2} />
              <h2 className="font-serif-lsp text-4xl text-[#0A1128] mt-6">Thank you.</h2>
              <p className="text-[#475569] mt-4 max-w-xl leading-relaxed">
                Your query has been received in confidence. A member of our team will be in touch within one business day.
              </p>
              <button
                onClick={() => setDone(false)}
                className="mt-8 px-6 py-3 border border-[#1A2547] text-[#1A2547] hover:bg-[#1A2547] hover:text-[#F9F8F6] text-xs tracking-[0.25em] uppercase font-semibold"
              >
                Submit another
              </button>
            </div>
          ) : (
            <form
              data-testid={QUERY.form}
              onSubmit={submit}
              className="bg-[#FFFFFF] border border-[#1A2547]/15 p-8 md:p-12 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Field label="Full name">
                  <Input
                    data-testid={QUERY.name}
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/25 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
                  />
                </Field>
                <Field label="Email">
                  <Input
                    data-testid={QUERY.email}
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/25 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
                  />
                </Field>
                <Field label="Phone">
                  <Input
                    data-testid={QUERY.phone}
                    required
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/25 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
                  />
                </Field>
                <Field label="Practice area">
                  <Select
                    value={form.practice_area}
                    onValueChange={(v) => set("practice_area", v)}
                  >
                    <SelectTrigger
                      data-testid={QUERY.practiceArea}
                      className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/25 focus:ring-0 focus:border-[#D4AF37] px-0"
                    >
                      <SelectValue placeholder="Select an area" />
                    </SelectTrigger>
                    <SelectContent>
                      {practiceOptions.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field label="Subject">
                <Input
                  data-testid={QUERY.subject}
                  required
                  value={form.subject}
                  onChange={(e) => set("subject", e.target.value)}
                  className="rounded-none border-x-0 border-t-0 border-b border-[#1A2547]/25 focus-visible:ring-0 focus-visible:border-[#D4AF37] px-0"
                />
              </Field>
              <Field label="Tell us about your matter">
                <Textarea
                  data-testid={QUERY.message}
                  required
                  minLength={5}
                  rows={6}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  className="rounded-none border-[#1A2547]/25 focus-visible:ring-0 focus-visible:border-[#D4AF37]"
                />
              </Field>

              <p className="text-xs text-[#475569]/80 leading-relaxed">
                Your submission is treated in strict confidence and does not, by itself, create an
                attorney–client relationship.
              </p>

              <button
                type="submit"
                data-testid={QUERY.submit}
                disabled={submitting || !form.practice_area}
                className="px-10 py-4 bg-[#1A2547] text-[#F9F8F6] hover:bg-[#D4AF37] hover:text-[#0A1128] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-xs tracking-[0.25em] uppercase font-semibold"
              >
                {submitting ? "Submitting…" : "Submit Query"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <Label className="eyebrow text-[#1A2547]/70 mb-3 block">{label}</Label>
      {children}
    </div>
  );
}

function Detail({ icon: Icon, title, body }) {
  return (
    <div className="flex gap-4">
      <Icon className="w-5 h-5 text-[#D4AF37] mt-1" strokeWidth={1.4} />
      <div>
        <p className="eyebrow text-[#1A2547]/60">{title}</p>
        <p className="text-[#0A1128] mt-1 whitespace-pre-line">{body}</p>
      </div>
    </div>
  );
}
