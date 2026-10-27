// 📬 Contact form with server-side validation messages.
import { useState, type FormEvent, type ReactNode } from "react";

import { api, ApiError, type ContactPayload } from "../lib/api";

const topics = [
  { value: "visit", label: "رزرو بازدید گالری" },
  { value: "advice", label: "مشاوره‌ی خرید" },
  { value: "service", label: "سرویس و تعمیر" },
  { value: "warranty", label: "گارانتی و اصالت" },
  { value: "other", label: "موضوع دیگر" },
] as const;

const empty: ContactPayload = {
  name: "",
  email: "",
  phone: "",
  topic: "visit",
  subject: "",
  message: "",
  consent: false,
};

type Errors = Partial<Record<keyof ContactPayload, string[] | undefined>>;

export function ContactScreen() {
  const [form, setForm] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [ticket, setTicket] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const set = <K extends keyof ContactPayload>(key: K, value: ContactPayload[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setErrors({});
    try {
      const result = await api.contact(form);
      setTicket(result.ticket);
      setForm(empty);
    } catch (error) {
      if (error instanceof ApiError && error.fields) {
        setErrors(error.fields as Errors);
      }
      setFormError(error instanceof Error ? error.message : "ارسال انجام نشد.");
    } finally {
      setSubmitting(false);
    }
  }

  const fieldError = (key: keyof ContactPayload) => errors[key]?.[0];

  return (
    <section className="screen" aria-labelledby="contact-title">
      <header className="stack">
        <p className="eyebrow">ارتباط با گالری</p>
        <h1 id="contact-title">با ما در تماس باشید</h1>
        <p className="muted">پیام شما ثبت می‌شود و کارشناسان گالری در کمترین زمان پاسخ می‌دهند.</p>
      </header>

      {ticket && (
        <div className="glass notice" role="status">
          <p>درخواست شما ثبت شد. شماره‌ی پیگیری: {ticket}</p>
        </div>
      )}

      <form className="glass stack" onSubmit={onSubmit} noValidate>
        <Field label="نام و نام خانوادگی" error={fieldError("name")}>
          <input className="input" value={form.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" aria-invalid={!!fieldError("name")} />
        </Field>
        <Field label="ایمیل" error={fieldError("email")}>
          <input className="input" type="email" inputMode="email" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" aria-invalid={!!fieldError("email")} />
        </Field>
        <Field label="شماره تماس" error={fieldError("phone")}>
          <input className="input" type="tel" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="۰۹۱۲۰۰۰۰۰۰۰" aria-invalid={!!fieldError("phone")} />
        </Field>
        <Field label="موضوع" error={fieldError("topic")}>
          <select className="select" value={form.topic} onChange={(e) => set("topic", e.target.value)}>
            {topics.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="عنوان پیام" error={fieldError("subject")}>
          <input className="input" value={form.subject} onChange={(e) => set("subject", e.target.value)} aria-invalid={!!fieldError("subject")} />
        </Field>
        <Field label="متن پیام" error={fieldError("message")}>
          <textarea className="textarea" value={form.message} onChange={(e) => set("message", e.target.value)} aria-invalid={!!fieldError("message")} />
        </Field>
        <label className="row" style={{ justifyContent: "flex-start", alignItems: "flex-start", fontSize: 14 }}>
          <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)} style={{ width: 20, height: 20, marginTop: 2 }} />
          <span>با نگهداری پیام برای پاسخ‌گویی موافقم.</span>
        </label>
        {fieldError("consent") && <p className="error">{fieldError("consent")}</p>}
        {formError && <p className="error" role="alert">{formError}</p>}
        <button type="submit" className="button" disabled={submitting}>
          {submitting ? "در حال ارسال…" : "ارسال پیام"}
        </button>
      </form>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
