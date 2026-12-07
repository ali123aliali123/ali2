import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const overHero = pathname === "/";
  const solid = !overHero || scrolled;

  useEffect(() => {
    // The pinned cinematic hero keeps the header transparent over the footage.
    const onScroll = () => {
      const hero = document.getElementById("hero");
      const heroPinned = hero
        ? hero.getBoundingClientRect().bottom >= window.innerHeight - 1
        : false;
      setScrolled(window.scrollY > 24 && !heroPinned);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-calm",
          solid
            ? "bg-ivory/95 shadow-[0_1px_0_rgba(10,17,40,0.08)] backdrop-blur-md"
            : "bg-transparent"
        )}
      >
        <div className="shell flex h-[70px] items-center justify-between gap-6 lg:h-[78px]">
          <Logo tone={solid ? "dark" : "light"} />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={isActive(link.to) ? "page" : undefined}
                    className={cn(
                      "group relative py-2 text-[13px] tracking-[0.01em] transition-colors duration-300",
                      solid ? "text-navy/80 hover:text-navy" : "text-white/80 hover:text-white",
                      isActive(link.to) && (solid ? "text-navy" : "text-white")
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-[1.5px] bg-champagne transition-all duration-500 ease-calm",
                        isActive(link.to) ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className={cn(
                "group relative hidden items-center gap-2 overflow-hidden rounded-full border px-4 py-[9px] text-[12.5px] font-medium transition-colors duration-500 md:inline-flex",
                solid
                  ? "border-navy/25 text-navy hover:border-navy"
                  : "border-white/40 text-white hover:border-white"
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 translate-x-[-101%] transition-transform duration-500 ease-calm group-hover:translate-x-0",
                  solid ? "bg-navy" : "bg-white"
                )}
              />
              <span
                className={cn(
                  "relative z-10 flex items-center gap-2",
                  solid ? "group-hover:text-ivory" : "group-hover:text-navy"
                )}
              >
                <PhoneIcon />
                {site.phone}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={cn(
                "relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden",
                solid ? "border-navy/20 text-navy" : "border-white/35 text-white"
              )}
            >
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="relative block h-3 w-4">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-4 bg-current transition-transform duration-300 ease-calm",
                    menuOpen && "top-[5px] rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 top-[5.5px] h-[1.5px] w-4 transition-opacity duration-200",
                    menuOpen ? "opacity-0" : "opacity-100"
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-4 transition-transform duration-300",
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 bg-navy text-ivory transition-[opacity,transform] duration-500 ease-calm lg:hidden",
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-[88px]">
          <nav aria-label="Mobile">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    tabIndex={menuOpen ? 0 : -1}
                    className={cn(
                      "block border-b border-white/10 py-4 font-display text-[26px] tracking-tight transition-all duration-500 ease-calm",
                      isActive(link.to) ? "text-champagne" : "text-ivory",
                      menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                    )}
                    style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <a
              href={site.phoneHref}
              tabIndex={menuOpen ? 0 : -1}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-[13px] text-ivory"
            >
              <PhoneIcon />
              {site.phone}
            </a>
            <p className="text-[12px] leading-relaxed text-ivory/50">
              {site.address.city} · {site.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-3.5 w-3.5">
      <path
        d="M4.6 2.2 3 2.9c-.6.3-.9.9-.8 1.5.5 2.8 1.7 5.2 3.5 7 1.8 1.8 4.2 3 7 3.5.6.1 1.2-.2 1.5-.8l.7-1.6c.2-.5 0-1.1-.5-1.4l-1.8-.9c-.4-.2-.9-.1-1.2.2l-.7.7c-1.4-.7-2.5-1.8-3.2-3.2l.7-.7c.3-.3.4-.8.2-1.2l-.9-1.8c-.3-.5-.9-.7-1.4-.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
