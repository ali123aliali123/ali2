import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Facebook, Instagram, Linkedin } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { Logo } from "./Logo";

const socialIcons = [
  { label: "Instagram", href: site.socials[0].href, Icon: Instagram },
  { label: "LinkedIn", href: site.socials[1].href, Icon: Linkedin },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  return (
    <footer className="bg-navy text-ivory/70">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed text-ivory/60">{site.description}</p>

            <form onSubmit={onSubmit} className="mt-8 max-w-sm">
              <label htmlFor="newsletter" className="eyebrow text-champagne">
                Newsletter
              </label>
              <p className="mt-2 text-[12.5px] text-ivory/50">Quarterly notes on the market and new listings.</p>
              <div className="mt-3 flex items-center gap-2 border-b border-white/20 pb-2 transition-colors focus-within:border-champagne">
                <input
                  id="newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-[13.5px] text-ivory placeholder:text-ivory/35 focus:outline-none"
                  aria-describedby="newsletter-status"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to the newsletter"
                  className="rounded-full border border-white/25 p-2 text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <p id="newsletter-status" aria-live="polite" className="mt-2 min-h-[16px] text-[11.5px] text-champagne">
                {status === "done" ? "Thank you — you are on the list." : ""}
                {status === "error" ? "Please enter a valid email address." : ""}
              </p>
            </form>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <h2 className="eyebrow text-champagne">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[13.5px] text-ivory/65 transition-colors hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-champagne">Contact</h2>
            <ul className="mt-4 space-y-3 text-[13.5px] text-ivory/65">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-ivory">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-ivory">
                  {site.email}
                </a>
              </li>
              <li className="pt-1 leading-relaxed">
                {site.address.line}
                <br />
                {site.address.city}
              </li>
              <li className="pt-1 text-ivory/50">{site.hours}</li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-champagne">Follow</h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-ivory/60">
              New listings, architectural notes, and occasional film.
            </p>
            <ul className="mt-4 flex items-center gap-2">
              {socialIcons.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-ivory/75 transition-colors hover:border-champagne hover:text-champagne"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11.5px] text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p>Austin, Texas · Representing exceptional homes since 1998</p>
        </div>
      </div>
    </footer>
  );
}
