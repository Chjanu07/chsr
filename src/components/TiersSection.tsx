import { Soon } from "@/components/Soon";

interface Counts {
  district: number;
  high: number;
  supreme: number;
}

export function TiersSection({ counts }: { counts: Counts }) {
  const tiers = [
    {
      name: "District Court",
      count: counts.district,
      body: "District & Sessions Courts across Uttar Pradesh, Maharashtra, and West Bengal.",
      soon: true,
    },
    {
      name: "High Court",
      count: counts.high,
      body: "Allahabad High Court (Prayagraj, Lucknow), Bombay High Court (Mumbai, Nagpur, Aurangabad), and Calcutta High Court (Kolkata, Jalpaiguri).",
      soon: false,
    },
    {
      name: "Supreme Court",
      count: counts.supreme,
      body: "Supreme Court of India, Senior Advocate and Advocate-on-Record practice.",
      soon: true,
    },
  ];

  return (
    <section id="tiers" className="relative scroll-mt-24 border-t border-hairline">
      <div id="courts" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
        <p className="label-mono mb-4">PRACTICE TIERS</p>
        <h2 className="display text-4xl leading-tight sm:text-5xl">Three court levels, one radar</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tiers.map((t) => (
            <div key={t.name} className="glass-card rounded-2xl p-8">
              <p className="label-mono">{t.name}</p>
              <p className="display mt-6 text-6xl">{t.count}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                advocates listed
              </p>
              <p className="mt-6 text-sm leading-relaxed text-ash">{t.body}</p>
              {t.soon && (
                <p className="mt-4 text-sm">
                  More advocates: <Soon />
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
