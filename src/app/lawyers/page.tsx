import type { Metadata } from "next";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LawyersDirectory } from "@/components/LawyersDirectory";

export const metadata: Metadata = {
  title: "Find Lawyers Near You — CH & SR LLP",
  description:
    "Allow location access to view verified District Court, High Court, and Supreme Court advocates near you across India.",
};

export default function LawyersPage() {
  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-[80vh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <LawyersDirectory />
        </div>
      </main>

      <Footer />
    </div>
  );
}
