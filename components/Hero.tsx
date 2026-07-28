"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const ROTATING_WORDS = ["products.", "platforms.", "brands.", "systems."];

const FRAGMENTS = [
  "01001011",
  "<div/>",
  "npm run",
  "AI.train()",
  "SEO++",
  "git push",
  "{ ui: true }",
  "Android",
  "10110100",
  "figma",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden byte-grid pt-36 pb-20 lg:pt-44 lg:pb-28">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-125 w-125 rounded-full bg-clay/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-[-10%] h-100 w-100 rounded-full bg-clay/10 blur-[100px]" />

      {/* floating code fragments (signature) */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {FRAGMENTS.map((frag, i) => (
          <span
            key={frag}
            className={`mono absolute text-[11px] text-clay/40 border border-clay/15 rounded px-2 py-1 bg-ink-soft/40 ${
              i % 2 === 0 ? "animate-drift" : "animate-drift-slow"
            }`}
            style={{
              top: `${8 + ((i * 37) % 78)}%`,
              left: `${4 + ((i * 53) % 88)}%`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            {frag}
          </span>
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="fade-up mb-7 inline-flex items-center gap-2 rounded-full border border-clay/30 bg-clay/5 px-4 py-1.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-clay animate-pulse-ring" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-clay" />
          </span>
          <span className="mono text-[11px] uppercase tracking-widest text-clay">
            Now booking Q4 2026 slots
          </span>
        </div>

        <h1 className="fade-up display max-w-4xl text-[13vw] leading-[0.95] font-semibold tracking-tight text-paper sm:text-6xl lg:text-7xl" style={{ animationDelay: "80ms" }}>
          We compile ideas
          <br />
          into{" "}
          <span className="relative inline-block text-clay">
            {ROTATING_WORDS[wordIndex]}
            <span className="mono ml-1 text-clay animate-blink">_</span>
          </span>
        </h1>

        <p className="fade-up mt-7 max-w-xl text-base leading-relaxed text-paper/60 sm:text-lg" style={{ animationDelay: "160ms" }}>
          Kodex Byte is a digital product studio for founders and teams who need
          web, mobile, AI, design and growth built by one accountable crew —
          shipped fast, engineered to last.
        </p>

        <div className="fade-up mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" style={{ animationDelay: "240ms" }}>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay px-7 py-4 mono text-sm uppercase tracking-wide font-medium text-ink hover:bg-clay-light transition-colors"
          >
            Get a proposal
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 mono text-sm uppercase tracking-wide font-medium text-paper hover:border-clay/50 hover:text-clay transition-colors"
          >
            See the work
          </a>
        </div>

        {/* stat strip */}
        <div className="fade-up mt-20 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-4" style={{ animationDelay: "320ms" }}>
          {[
            ["120+", "Products shipped"],
            ["6", "Core disciplines"],
            ["38", "Countries served"],
            ["4.9/5", "Client rating"],
          ].map(([stat, label]) => (
            <div key={label}>
              <div className="display text-2xl font-semibold text-paper sm:text-3xl">{stat}</div>
              <div className="mono mt-1 text-[11px] uppercase tracking-wider text-paper/45">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
