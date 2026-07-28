const NAMES = [
  "NimbusPay",
  "Orchid Health",
  "Ferrous Labs",
  "Loomstack",
  "Vantable",
  "Greywing",
  "Parcel & Co",
  "Heliostat",
];

export default function Marquee() {
  const items = [...NAMES, ...NAMES];
  return (
    <section className="border-y border-white/10 bg-ink-soft/40 py-6 overflow-hidden">
      <div className="mono mb-3 text-center text-[11px] uppercase tracking-widest text-paper/35 px-6">
        Trusted by teams building the next thing
      </div>
      <div className="flex w-max animate-marquee">
        {items.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="display mx-8 whitespace-nowrap text-xl font-medium text-paper/25 hover:text-clay/70 transition-colors"
          >
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}
