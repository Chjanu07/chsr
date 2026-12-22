import type { Metadata, Viewport } from "next";
import { Inter, Alice, JetBrains_Mono, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { AdaptiveFPSProvider } from "@/components/AdaptiveFPSProvider";
import { Preloader } from "@/components/Preloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const alice = Alice({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alice",
  display: "swap",
});

const deva = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  variable: "--font-deva",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CH & SR LLP — Advocate Radar | Uttar Pradesh",
  description:
    "Find advocates within your radius across Uttar Pradesh and Maharashtra. District Court, High Court and Supreme Court representation.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${alice.variable} ${deva.variable} ${jetbrains.variable}`}
    >
      <body>
        <AdaptiveFPSProvider>
          <Preloader />
          {children}
        </AdaptiveFPSProvider>
      </body>
    </html>
  );
}
