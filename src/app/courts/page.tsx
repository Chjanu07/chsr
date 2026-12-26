import type { Metadata } from "next";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourtsOverview } from "@/components/CourtsOverview";

export const metadata: Metadata = {
  title: "Courts Across India — CH & SR LLP",
  description:
    "Explore Supreme Court, State High Courts, Benches, and District Courts across covered Indian states.",
};

export default function CourtsPage() {
  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-[80vh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <CourtsOverview />
        </div>
      </main>

      <Footer />
    </div>
  );
}
