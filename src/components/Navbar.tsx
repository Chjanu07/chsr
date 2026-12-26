"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  const links = [
    { label: t.nav.radar, href: "/#radar", active: pathname === "/" },
    { label: t.nav.courts, href: "/courts", active: pathname === "/courts" },
    { label: t.nav.directory, href: "/lawyers", active: pathname === "/lawyers" },
    { label: t.nav.tiers, href: "/#tiers", active: false },
    { label: t.nav.contact, href: "#contact", active: false },
  ];

  return (
    <nav className="glass sticky top-0 z-50 border-x-0 border-t-0">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4">
        <Link href="/" aria-label="CH&SR home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`label-mono relative pb-1 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:bg-white after:transition-all after:duration-300 hover:text-white hover:after:w-full ${
                  l.active ? "text-white after:w-full" : "text-white/70 after:w-0"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href="#contact"
            className="label-mono hidden border border-white/60 px-4 py-2.5 text-white transition-all duration-300 hover:bg-white hover:text-black xl:inline-block"
          >
            {t.nav.bookCta}
          </a>
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="glass rounded-full p-2.5 lg:hidden"
          >
            {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-hairline lg:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {links.map((l) => (
                <li key={l.href} className="border-b border-hairline last:border-0">
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`label-mono block py-4 ${
                      l.active ? "text-white" : "text-white/80"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="label-mono block border border-white/60 py-3 text-center text-white"
                >
                  {t.nav.bookCta}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
