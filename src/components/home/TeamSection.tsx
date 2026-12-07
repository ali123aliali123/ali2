import { Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { team } from "@/data/team";

export function TeamSection() {
  return (
    <section className="shell py-20 lg:py-28" aria-labelledby="team-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <Eyebrow>Our Team</Eyebrow>
          <h2
            id="team-title"
            className="mt-4 max-w-xl font-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.02em]"
          >
            The People Behind Horizon
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-navy/55">
            A small team of advisors, each responsible for a handful of clients at a time.
          </p>
        </Reveal>
      </div>

      <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, index) => (
          <Reveal as="li" key={member.id} delay={index * 70}>
            <div className="group">
              <div className="relative overflow-hidden rounded-[16px] bg-navy/5">
                <img
                  src={member.photo}
                  alt={`Portrait of ${member.name}`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-all duration-[900ms] ease-calm group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex translate-y-2 gap-2 bg-gradient-to-t from-navy/80 to-transparent p-3 opacity-0 transition-all duration-500 ease-calm group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <a
                    href={`mailto:${member.email}`}
                    aria-label={`Email ${member.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-navy"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={`tel:${member.phone.replace(/[^\d+]/g, "")}`}
                    aria-label={`Call ${member.name}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white hover:text-navy"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
              <h3 className="mt-4 font-display text-[16px] font-medium text-navy">{member.name}</h3>
              <p className="mt-0.5 text-[12px] text-navy/55">{member.role}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
