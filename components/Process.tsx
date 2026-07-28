import Reveal from "./Reveal";

const STEPS = [
  {
    step: "compile",
    title: "Discover & scope",
    desc: "We audit your goals, users, and constraints, then define a scope with clear deliverables and a fixed timeline.",
  },
  {
    step: "build",
    title: "Design & develop",
    desc: "Design and engineering move in parallel. You see working builds every week, not just decks.",
  },
  {
    step: "test",
    title: "QA & harden",
    desc: "Cross-device testing, performance passes, and security review before anything reaches production.",
  },
  {
    step: "deploy",
    title: "Ship & support",
    desc: "We launch, monitor, and stay on retainer for iteration — your product keeps improving after go-live.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="mono text-xs uppercase tracking-widest text-clay">How we work</span>
          <h2 className="display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
            A build pipeline, not a black box.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-0 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 90}>
              <div className="relative border-t border-white/10 py-8 pr-6 lg:border-t-0 lg:border-l lg:py-2 lg:pl-8 lg:pr-8">
                <span className="mono text-[11px] text-clay">Step {String(i + 1).padStart(2, "0")}</span>
                <div className="mono mt-3 text-sm text-paper/40">{s.step}()</div>
                <h3 className="display mt-2 text-xl font-semibold text-paper">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/50">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
