const brandLogos = [
  "Dior", "Chanel", "Hermès", "Guerlain", "Givenchy", "Lancôme",
  "Cartier", "Bvlgari", "Kenzo", "Boss", "Lacoste", "Mauboussin",
  "Tumi", "Cerruti 1881", "Majorica", "Louis Vuitton", "Burberry",
];

export function BrandRibbon() {
  const loop = [...brandLogos, ...brandLogos];
  return (
    <div className="bg-[#0A0A0A] border-y border-[color:var(--gold)]/20 py-8 overflow-hidden">
      <div className="flex marquee whitespace-nowrap">
        {loop.map((b, i) => (
          <span
            key={`${b}-${i}`}
            className="font-display text-2xl md:text-3xl text-ivory/60 mx-10 tracking-wide"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}
