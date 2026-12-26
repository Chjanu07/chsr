import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RadarPreview } from "@/components/RadarPreview";
import { CourtsSection } from "@/components/CourtsSection";
import { DirectorySection } from "@/components/DirectorySection";
import { TiersSection } from "@/components/TiersSection";
import { HeroTagline } from "@/components/HeroTagline";
import { HeroCopy } from "@/components/HeroCopy";
import { ADVOCATES } from "@/data/advocates";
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
            <HeroTagline />
            <HeroCopy />
          </div>

          <div className="relative mx-auto w-full max-w-xl p-5 sm:p-6">
            <span className="bracket bracket-tl" />
            <span className="bracket bracket-tr" />
            <span className="bracket bracket-bl" />
            <span className="bracket bracket-br" />
            <RadarPreview />
          </div>
        </section>

        <CourtsSection />
        <DirectorySection />
        <TiersSection counts={counts} />
      </main>

      <Footer />
    </div>
  );
}
