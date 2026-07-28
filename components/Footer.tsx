import { Mail, Globe, MessageCircle, AtSign } from "lucide-react";

const SITEMAP = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Stack", href: "#stack" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const SERVICES_LIST = [
  "Web Development",
  "Android App Development",
  "AI & Machine Learning",
  "Graphic Designing",
  "Digital Marketing",
  "SEO",
];

const SOCIALS = [
  { icon: Mail, href: "mailto:hello@kodexbyte.com", label: "Email" },
  { icon: AtSign, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: MessageCircle, href: "https://github.com", label: "GitHub" },
  { icon: Globe, href: "https://instagram.com", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-soft/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-clay text-ink mono font-bold text-sm">
                Kb
              </span>
              <span className="display font-semibold text-lg tracking-tight text-paper">
                Kodex<span className="text-clay">Byte</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/50">
              A digital product studio building web, mobile, AI, design and
              growth for teams that need to move fast without breaking
              quality.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-paper/60 hover:border-clay/50 hover:text-clay transition-colors"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4 lg:grid-cols-2">
            <div>
              <div className="mono text-[11px] uppercase tracking-widest text-paper/40 mb-4">Sitemap</div>
              <ul className="flex flex-col gap-3">
                {SITEMAP.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-paper/65 hover:text-clay transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mono text-[11px] uppercase tracking-widest text-paper/40 mb-4">Services</div>
              <ul className="flex flex-col gap-3">
                {SERVICES_LIST.map((item) => (
                  <li key={item} className="text-sm text-paper/65">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mono text-[11px] uppercase tracking-widest text-paper/40 mb-4">Get in touch</div>
            <a href="mailto:hello@kodexbyte.com" className="block text-sm text-paper/65 hover:text-clay transition-colors">
              hello@kodexbyte.com
            </a>
            <a href="tel:+11234567890" className="mt-2 block text-sm text-paper/65 hover:text-clay transition-colors">
              +1 (123) 456-7890
            </a>
            <p className="mt-2 text-sm text-paper/50">Rawalpindi, Pakistan</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <span className="mono text-[11px] text-paper/35">
            © {new Date().getFullYear()} Kodex Byte. All rights reserved.
          </span>
          <span className="mono text-[11px] text-paper/35">
            Built with Next.js &amp; TypeScript
          </span>
        </div>
      </div>
    </footer>
  );
}
