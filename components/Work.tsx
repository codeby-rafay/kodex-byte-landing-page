import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const PROJECTS = [
  {
    name: "NimbusPay",
    category: "Fintech · Web + AI",
    result: "+64% conversion",
    color: "from-clay/25",
  },
  {
    name: "Orchid Health",
    category: "Healthtech · Android",
    result: "212K installs",
    color: "from-clay/15",
  },
  {
    name: "Loomstack",
    category: "SaaS · Brand + SEO",
    result: "#1 for 40 keywords",
    color: "from-clay/20",
  },
];

export default function Work() {
  return (
    <section id="work" className="relative py-24 lg:py-32 bg-ink-soft/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <span className="mono text-xs uppercase tracking-widest text-clay">Selected work</span>
              <h2 className="display mt-3 text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
                Shipped, measured, repeated.
              </h2>
            </div>
            <a
              href="#contact"
              className="hidden shrink-0 items-center gap-1.5 mono text-xs uppercase tracking-wider text-paper/60 hover:text-clay transition-colors lg:flex"
            >
              View full portfolio <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/10">
                <div className={`absolute inset-0 bg-linear-to-br ${p.color} to-transparent opacity-60 transition-opacity group-hover:opacity-100`} />
                <div className="relative flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
                  <div>
                    <span className="mono text-[11px] uppercase tracking-widest text-paper/45">{p.category}</span>
                    <h3 className="display mt-2 text-2xl font-semibold text-paper sm:text-3xl">{p.name}</h3>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="display text-xl font-semibold text-clay">{p.result}</div>
                      <div className="mono text-[10px] uppercase tracking-wider text-paper/40">key outcome</div>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 text-paper transition-all group-hover:border-clay group-hover:bg-clay group-hover:text-ink">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
