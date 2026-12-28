"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NavbarAuthMenu } from "@/components/NavbarAuthMenu";
import { HelpDeskTrigger } from "@/components/HelpDeskTrigger";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  useEffect(() => {
    if (!consultOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setConsultOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [consultOpen]);

  const links = [
    { label: t.nav.radar, href: "/#radar", active: pathname === "/" },
    { label: t.nav.courts, href: "/courts", active: pathname === "/courts" },
    { label: t.nav.directory, href: "/lawyers", active: pathname === "/lawyers" },
    { label: t.nav.tiers, href: "/practice-tiers", active: false },
    { label: t.nav.contact, href: "#contact", active: false },
  ];

  return (
    <>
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
            <button
              type="button"
              onClick={() => setConsultOpen(true)}
              className="label-mono hidden border border-white/60 px-4 py-2.5 text-white transition-all duration-300 hover:bg-white hover:text-black xl:inline-block"
            >
              {t.nav.bookCta}
            </button>
            <HelpDeskTrigger />
            <NavbarAuthMenu />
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
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setConsultOpen(true);
                    }}
                    className="label-mono block w-full border border-white/60 py-3 text-center text-white transition-colors hover:bg-white hover:text-black"
                  >
                    {t.nav.bookCta}
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence>
        {consultOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConsultOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Book consultation status"
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative w-full max-w-md rounded-2xl border border-white/25 bg-black/95 p-8 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setConsultOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 p-1.5 text-white/50 transition-colors hover:text-white"
              >
                <X size={16} strokeWidth={1.5} />
              </button>

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/[0.04]">
                <Clock size={20} strokeWidth={1.5} className="text-white" />
              </div>

              <p className="label-mono mt-5 text-white/65">BOOK CONSULTATION</p>
              <h2 className="display mt-3 text-3xl text-white">Will be available soon</h2>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                Direct online consultation booking is currently being finalized. In the meantime,
                you can locate verified advocates near you on the radar.
              </p>

              <button
                type="button"
                onClick={() => setConsultOpen(false)}
                className="mt-6 w-full bg-white px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition-opacity hover:opacity-85"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
