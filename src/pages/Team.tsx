import { PageHeader } from "@/components/PageHeader";
import { TeamSection } from "@/components/home/TeamSection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { team } from "@/data/team";

export function Team() {
  return (
    <>
      <PageHeader
        eyebrow="Team"
        title="Advisors Who Know the Homes"
        intro="Four advisors, each responsible for a small number of clients. You will work with the same person from the first conversation to the final signature."
      />

      <TeamSection />

      <section className="bg-white py-16 lg:py-20" aria-labelledby="bios-title">
        <div className="shell">
          <Reveal>
            <Eyebrow>Meet the Advisors</Eyebrow>
            <h2 id="bios-title" className="mt-4 font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-semibold tracking-[-0.02em]">
              In their own words
            </h2>
          </Reveal>

          <ul className="mt-10 border-t border-navy/10">
            {team.map((member, index) => (
              <Reveal as="li" key={member.id} delay={index * 60} className="border-b border-navy/10">
                <div className="grid gap-3 py-7 sm:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] sm:gap-10">
                  <div>
                    <p className="font-display text-[16px] font-medium text-navy">{member.name}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-700">
                      {member.role}
                    </p>
                  </div>
                  <p className="max-w-xl text-[13.5px] leading-[1.8] text-navy/60">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner className="pt-16 lg:pt-20" />
    </>
  );
}
