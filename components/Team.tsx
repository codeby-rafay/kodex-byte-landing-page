import Reveal from "./Reveal";

const TEAM = [
  { id: 1, name: "John Doe", role: "Founder / Engineering", initials: "JD" },
  { id: 2, name: "John Doe", role: "Design Lead", initials: "JD" },
  { id: 3, name: "John Doe", role: "AI & Backend", initials: "JD" },
  { id: 4, name: "John Doe", role: "Growth & SEO", initials: "JD" },
];

export default function Team() {
  return (
    <section id="team" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="mono text-xs uppercase tracking-widest text-clay">The crew</span>
          <h2 className="display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
            Small team, senior on every seat.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.id} delay={i * 70}>
              <div className="group rounded-2xl border border-white/10 bg-ink-soft/40 p-6 transition-colors hover:border-clay/40">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-clay/15 mono text-sm font-medium text-clay transition-colors group-hover:bg-clay group-hover:text-ink">
                  {member.initials}
                </div>
                <h3 className="display mt-5 text-base font-semibold text-paper">{member.name}</h3>
                <p className="mono mt-1 text-[11px] uppercase tracking-wider text-paper/45">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
