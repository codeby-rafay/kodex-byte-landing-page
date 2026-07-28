import { Globe, Smartphone, BrainCircuit, PenTool, Megaphone, Search } from "lucide-react";
import Reveal from "./Reveal";

const SERVICES = [
  {
    icon: Globe,
    tag: "WEB",
    title: "Web Development",
    desc: "Fast, accessible, SEO-ready web platforms built on modern frameworks — from marketing sites to complex dashboards.",
  },
  {
    icon: Smartphone,
    tag: "MOBILE",
    title: "Android App Development",
    desc: "Native and cross-platform Android apps engineered for performance, offline resilience, and Play Store readiness.",
  },
  {
    icon: BrainCircuit,
    tag: "AI/ML",
    title: "AI & Machine Learning",
    desc: "Custom models, LLM integrations, and automation pipelines that turn your data into a working advantage.",
  },
  {
    icon: PenTool,
    tag: "DESIGN",
    title: "Graphic Designing",
    desc: "Brand identity, UI systems, and visual assets that make your product instantly recognizable and trusted.",
  },
  {
    icon: Megaphone,
    tag: "GROWTH",
    title: "Digital Marketing",
    desc: "Campaign strategy across paid, social, and content channels — measured against real revenue, not vanity metrics.",
  },
  {
    icon: Search,
    tag: "SEO",
    title: "Search Engine Optimization",
    desc: "Technical audits, content architecture, and link strategy that compound your organic visibility over time.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-6 mb-14">
            <div>
              <span className="mono text-xs uppercase tracking-widest text-clay">Capabilities</span>
              <h2 className="display mt-3 text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
                Six disciplines,
                <br className="hidden sm:block" /> one accountable team.
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm leading-relaxed text-paper/50 lg:block">
              No handoffs between agencies. Every service below is delivered
              in-house by specialists who talk to each other daily.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <div className="group relative h-full bg-ink p-8 transition-colors hover:bg-ink-soft">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-clay/10 text-clay transition-colors group-hover:bg-clay group-hover:text-ink">
                    <s.icon size={20} strokeWidth={1.75} />
                  </div>
                  <span className="mono text-[10px] tracking-widest text-paper/30">{s.tag}</span>
                </div>
                <h3 className="display mt-6 text-lg font-semibold text-paper">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/50">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
