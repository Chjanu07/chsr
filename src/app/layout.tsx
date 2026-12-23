import type { Metadata, Viewport } from "next";
import {
  Inter,
  Alice,
  JetBrains_Mono,
  Noto_Serif_Devanagari,
  Noto_Serif_Bengali,
  Noto_Serif_Gurmukhi,
  Noto_Serif_Telugu,
  Noto_Nastaliq_Urdu,
} from "next/font/google";
import "./globals.css";
import { AdaptiveFPSProvider } from "@/components/AdaptiveFPSProvider";
import { LanguageProvider } from "@/components/LanguageProvider";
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

const bengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400"],
  variable: "--font-bengali",
  display: "swap",
});

const gurmukhi = Noto_Serif_Gurmukhi({
  subsets: ["gurmukhi", "latin"],
  weight: ["400"],
  variable: "--font-gurmukhi",
  display: "swap",
});

const telugu = Noto_Serif_Telugu({
  subsets: ["telugu", "latin"],
  weight: ["400"],
  variable: "--font-telugu",
  display: "swap",
});

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic", "latin"],
  weight: ["400"],
  variable: "--font-urdu",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CH & SR LLP — Advocate Radar | UP, MH, WB, Bihar, Rajasthan & Andhra Pradesh",
  description:
    "Find advocates within your radius across Uttar Pradesh, Maharashtra, West Bengal, Bihar, Rajasthan and Andhra Pradesh. District Court, High Court and Supreme Court representation.",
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
      className={`${inter.variable} ${alice.variable} ${deva.variable} ${bengali.variable} ${gurmukhi.variable} ${telugu.variable} ${urdu.variable} ${jetbrains.variable}`}
    >
      <body>
        <AdaptiveFPSProvider>
          <LanguageProvider>
            <Preloader />
            {children}
          </LanguageProvider>
        </AdaptiveFPSProvider>
      </body>
    </html>
  );
}
