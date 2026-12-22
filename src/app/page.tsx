import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RadarPreview } from "@/components/RadarPreview";
import { LocateButton } from "@/components/LocateButton";
import { DirectorySection } from "@/components/DirectorySection";
import { TiersSection } from "@/components/TiersSection";
import { ADVOCATES } from "@/data/advocates";
import { SITE } from "@/lib/config";
import { tiersOf } from "@/lib/geo";

export default function Home() {
  const counts = {
    district: ADVOCATES.filter((l) => tiersOf(l).includes("District Court")).length,
    high: ADVOCATES.filter((l) => tiersOf(l).includes("High Court")).length,
    supreme: ADVOCATES.filter((l) => tiersOf(l).includes("Supreme Court")).length,
  };

  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <section
          id="radar"
          className="relative mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24"
        >
          <div>
            <p className="label-mono mb-6">UTTAR PRADESH • MAHARASHTRA • 300 KM ADVOCATE RADAR</p>
            <h1 lang="hi" className="display text-6xl leading-[1.3] sm:text-7xl xl:text-8xl">
              न्याय ही धर्म है
            </h1>
            <p className="display mt-6 text-2xl leading-snug text-ash sm:text-3xl">
              {SITE.tagline}
            </p>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ash">
              Locate advocates across District Courts, the Allahabad and Bombay High Courts and the
              Supreme Court, ranked by distance from where you are.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <LocateButton className="bg-white px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-black transition-opacity hover:opacity-85">
                Enable live location radar
              </LocateButton>
              <a
                href="#directory"
                className="border border-white/40 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-white"
              >
                Browse directory →
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-xl p-6">
            <span className="bracket bracket-tl" />
            <span className="bracket bracket-tr" />
            <span className="bracket bracket-bl" />
            <span className="bracket bracket-br" />
            <RadarPreview />
          </div>
        </section>

        <DirectorySection />
        <TiersSection counts={counts} />
      </main>

      <Footer />
    </div>
  );
}
