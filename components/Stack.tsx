import Reveal from "./Reveal";

const STACK_GROUPS = [
  {
    label: "Frontend",
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    label: "Mobile",
    tools: ["Kotlin", "Jetpack Compose", "React Native", "Firebase"],
  },
  {
    label: "AI / ML",
    tools: ["PyTorch", "OpenAI API", "LangChain", "Pinecone"],
  },
  {
    label: "Infra",
    tools: ["AWS", "Docker", "PostgreSQL", "Vercel"],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="relative py-24 lg:py-32 bg-ink-soft/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <span className="mono text-xs uppercase tracking-widest text-clay">Under the hood</span>
          <h2 className="display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
            Tools chosen for the problem, not the trend.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((group, i) => (
            <Reveal key={group.label} delay={i * 80}>
              <div className="rounded-2xl border border-white/10 bg-ink p-6 h-full">
                <div className="mono text-[11px] uppercase tracking-widest text-clay mb-4">{group.label}</div>
                <ul className="flex flex-col gap-2.5">
                  {group.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2.5 text-sm text-paper/70">
                      <span className="h-1 w-1 rounded-full bg-clay/60" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
