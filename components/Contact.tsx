import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 lg:py-32 byte-grid">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-transparent to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <span className="mono text-xs uppercase tracking-widest text-clay">Let&apos;s build</span>
          <h2 className="display mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-paper sm:text-5xl lg:text-6xl">
            Have a product worth shipping?
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-paper/55">
            Tell us where it stands today and where it needs to go. We reply
            with scope and timeline within one business day.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:hello@kodexbyte.com"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-clay px-8 py-4 mono text-sm uppercase tracking-wide font-medium text-ink hover:bg-clay-light transition-colors"
            >
              <Mail size={16} />
              hello@kodexbyte.com
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 mono text-sm uppercase tracking-wide font-medium text-paper hover:border-clay/50 hover:text-clay transition-colors"
            >
              Browse portfolio
              <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
