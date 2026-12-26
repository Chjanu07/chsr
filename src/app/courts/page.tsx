import type { Metadata } from "next";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourtsExplorer } from "@/components/CourtsExplorer";

export const metadata: Metadata = {
  title: "Courts & Advocate Directory — CH & SR LLP",
  description:
    "Browse District Court, High Court, and Supreme Court advocates across India by state, bench, experience, and live GPS distance.",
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
          <CourtsExplorer />
        </div>
      </main>

      <Footer />
    </div>
  );
}
