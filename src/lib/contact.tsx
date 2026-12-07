import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
import { site } from "@/data/site";

type ContactMode = "general" | "agent" | "viewing";

interface ContactRequest {
  mode: ContactMode;
  propertyName?: string;
  agentName?: string;
}

interface ContactContextValue {
  open: (request?: ContactRequest) => void;
}

const ContactContext = createContext<ContactContextValue | null>(null);

const COPY: Record<ContactMode, { title: string; intro: string; submit: string }> = {
  general: {
    title: "Get in Touch",
    intro: "Tell us what you are looking for and an advisor will reply within one business day.",
    submit: "Send enquiry",
  },
  agent: {
    title: "Contact Your Advisor",
    intro: "Send a direct message and your advisor will be in touch shortly.",
    submit: "Send message",
  },
  viewing: {
    title: "Schedule a Viewing",
    intro: "Choose a preferred date and we will confirm a private viewing.",
    submit: "Request viewing",
  },
};

export function ContactProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ContactRequest | null>(null);
  const open = useCallback((next: ContactRequest = { mode: "general" }) => setRequest(next), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <ContactContext.Provider value={value}>
      {children}
      <ContactDialog request={request} onClose={() => setRequest(null)} />
    </ContactContext.Provider>
  );
}

export function useContact() {
  const context = useContext(ContactContext);
  if (!context) throw new Error("useContact must be used inside ContactProvider");
  return context;
}

function ContactDialog({ request, onClose }: { request: ContactRequest | null; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", date: "", message: "" });
  const firstField = useRef<HTMLInputElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);

  const isOpen = Boolean(request);
  const mode = request?.mode ?? "general";
  const copy = COPY[mode];

  useEffect(() => {
    if (!isOpen) return;
    setSent(false);
    setError("");
    const timer = window.setTimeout(() => firstField.current?.focus(), 80);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please add your name and a valid email address.");
      return;
    }
    try {
      const key = "horizon:enquiries";
      const previous = JSON.parse(window.localStorage.getItem(key) || "[]");
      window.localStorage.setItem(
        key,
        JSON.stringify([
          ...(Array.isArray(previous) ? previous : []),
          { ...form, mode, propertyName: request?.propertyName ?? null, createdAt: new Date().toISOString() },
        ])
      );
    } catch {
      /* enquiry still confirmed to the visitor even if storage is unavailable */
    }
    setError("");
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/55 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="max-h-[92svh] w-full max-w-[520px] overflow-y-auto rounded-t-[20px] bg-ivory p-6 shadow-2xl sm:rounded-[20px] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-champagne-700">
              {mode === "viewing" ? "Private viewing" : mode === "agent" ? "Direct enquiry" : "Contact"}
            </p>
            <h2 id="contact-title" className="mt-2 font-display text-[24px] font-semibold tracking-[-0.02em]">
              {copy.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy/60 transition-colors hover:border-navy hover:text-navy"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {sent ? (
          <div className="px-6 pb-8 pt-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne/20 text-champagne-700">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-[18px] font-medium text-navy">Thank you — your request is noted.</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-navy/60">
              An advisor will confirm by email. For anything urgent, call{" "}
              <a href={site.phoneHref} className="text-navy underline decoration-champagne decoration-2 underline-offset-2">
                {site.phone}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-11 w-full rounded-[10px] bg-navy text-[13px] font-medium text-ivory transition-colors hover:bg-navy-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="px-6 pb-7 pt-4">
            <p className="text-[13px] leading-relaxed text-navy/60">
              {request?.propertyName ? `Regarding ${request.propertyName}. ` : ""}
              {request?.agentName ? `With ${request.agentName}. ` : ""}
              {copy.intro}
            </p>

            <div className="mt-5 space-y-3">
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Full name</span>
                <input
                  ref={firstField}
                  value={form.name}
                  onChange={update("name")}
                  autoComplete="name"
                  required
                  className="mt-1.5 w-full rounded-[10px] border border-navy/15 bg-ivory/60 px-3 py-2.5 text-[14px] outline-none focus:border-champagne"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  autoComplete="email"
                  required
                  className="mt-1.5 w-full rounded-[10px] border border-navy/15 bg-ivory/60 px-3 py-2.5 text-[14px] outline-none focus:border-champagne"
                />
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">
                    Phone <span className="normal-case tracking-normal text-navy/30">(optional)</span>
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={update("phone")}
                    autoComplete="tel"
                    className="mt-1.5 w-full rounded-[10px] border border-navy/15 bg-ivory/60 px-3 py-2.5 text-[14px] outline-none focus:border-champagne"
                  />
                </label>
                {mode === "viewing" ? (
                  <label className="block">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">
                      Preferred date
                    </span>
                    <input
                      type="date"
                      value={form.date}
                      onChange={update("date")}
                      className="mt-1.5 w-full rounded-[10px] border border-navy/15 bg-ivory/60 px-3 py-2.5 text-[14px] outline-none focus:border-champagne"
                    />
                  </label>
                ) : null}
              </div>
              <label className="block">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Message</span>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  rows={3}
                  className="mt-1.5 w-full resize-none rounded-[10px] border border-navy/15 bg-ivory/60 px-3 py-2.5 text-[14px] outline-none focus:border-champagne"
                />
              </label>
            </div>

            {error ? (
              <p role="alert" className="mt-3 text-[12px] text-[#9b2c2c]">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-5 h-11 w-full rounded-[10px] bg-navy text-[13px] font-medium text-ivory transition-colors hover:bg-navy-700"
            >
              {copy.submit}
            </button>
            <p className="mt-3 text-center text-[11px] text-navy/40">
              We reply within one business day. No mailing lists, ever.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
