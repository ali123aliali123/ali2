import { useState } from "react";
import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

const inputClass =
  "mt-1.5 w-full rounded-[10px] border border-navy/15 bg-white px-3 py-2.5 text-[14px] text-navy outline-none transition-colors placeholder:text-navy/35 focus:border-champagne";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "Buying a home", message: "" });
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  const update =
    (key: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) {
      setStatus("error");
      return;
    }
    try {
      const key = "horizon:enquiries";
      const previous = JSON.parse(window.localStorage.getItem(key) || "[]");
      window.localStorage.setItem(
        key,
        JSON.stringify([
          ...(Array.isArray(previous) ? previous : []),
          { ...form, mode: "general", createdAt: new Date().toISOString() },
        ])
      );
    } catch {
      /* enquiry is still confirmed to the visitor */
    }
    setStatus("done");
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's Talk About Your Next Home"
        intro="Tell us what you are looking for — or what you are thinking of selling — and an advisor will reply within one business day."
      />

      <section className="shell pb-20 lg:pb-28" aria-label="Contact details and form">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <ul className="space-y-6 border-t border-navy/10 pt-8">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-champagne-700" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-navy/40">Telephone</p>
                  <a href={site.phoneHref} className="mt-1 block text-[15px] text-navy hover:underline">
                    {site.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-champagne-700" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-navy/40">Email</p>
                  <a href={`mailto:${site.email}`} className="mt-1 block text-[15px] text-navy hover:underline">
                    {site.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-champagne-700" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-navy/40">Office</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-navy">
                    {site.address.line}
                    <br />
                    {site.address.city}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 text-champagne-700" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-navy/40">Hours</p>
                  <p className="mt-1 text-[15px] text-navy">{site.hours}</p>
                </div>
              </li>
            </ul>

            <div className="mt-10 overflow-hidden rounded-[18px]">
              <img
                src="/images/about-main.jpg"
                alt="Horizon Properties office exterior"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-[18px] border border-navy/10 bg-ivory p-6 sm:p-8">
              {status === "done" ? (
                <div className="py-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne/20 text-champagne-700">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-display text-[20px] font-medium text-navy">Thank you — message received.</h2>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-navy/60">
                    An advisor will reply within one business day. For anything urgent, call{" "}
                    <a href={site.phoneHref} className="text-navy underline decoration-champagne decoration-2 underline-offset-2">
                      {site.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setForm({ name: "", email: "", phone: "", interest: "Buying a home", message: "" });
                    }}
                    className="mt-6 text-[12.5px] font-medium text-navy/60 underline underline-offset-4 hover:text-navy"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h2 className="font-display text-[20px] font-medium text-navy">Send an enquiry</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="block sm:col-span-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Full name</span>
                      <input value={form.name} onChange={update("name")} autoComplete="name" required className={inputClass} />
                    </label>
                    <label className="block sm:col-span-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Email</span>
                      <input type="email" value={form.email} onChange={update("email")} autoComplete="email" required className={inputClass} />
                    </label>
                    <label className="block sm:col-span-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">
                        Phone <span className="normal-case tracking-normal text-navy/30">(optional)</span>
                      </span>
                      <input type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" className={inputClass} />
                    </label>
                    <label className="block sm:col-span-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">I am</span>
                      <select value={form.interest} onChange={update("interest")} className={inputClass}>
                        <option>Buying a home</option>
                        <option>Selling a property</option>
                        <option>Investing</option>
                        <option>Requesting a valuation</option>
                      </select>
                    </label>
                    <label className="block sm:col-span-2">
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-navy/45">Message</span>
                      <textarea value={form.message} onChange={update("message")} rows={4} className={`${inputClass} resize-none`} />
                    </label>
                  </div>

                  {status === "error" ? (
                    <p role="alert" className="mt-3 text-[12px] text-[#9b2c2c]">
                      Please add your name and a valid email address.
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="mt-5 h-11 w-full rounded-[10px] bg-navy text-[13px] font-medium text-ivory transition-colors hover:bg-navy-700"
                  >
                    Send enquiry
                  </button>
                  <p className="mt-3 text-center text-[11px] text-navy/40">
                    We reply within one business day. No mailing lists, ever.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
