"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, LifeBuoy, LogIn, LogOut, Shield, User } from "lucide-react";
import { signOutUser, useAuth } from "@/lib/auth";

export function NavbarAuthMenu() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, username, isAdmin, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (loading) {
    return (
      <span className="glass inline-flex h-[30px] w-[78px] items-center justify-center border border-white/15 font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
        ···
      </span>
    );
  }

  if (!user) {
    const loginHref =
      pathname && pathname !== "/login" && pathname !== "/signup"
        ? `/login?next=${encodeURIComponent(pathname)}`
        : "/login";

    return (
      <Link
        href={loginHref}
        className="glass inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white hover:text-white"
      >
        <LogIn size={12} strokeWidth={1.6} />
        <span>Sign In</span>
      </Link>
    );
  }

  const label = username ?? user.email?.split("@")[0] ?? "Account";

  const handleSignOut = async () => {
    setOpen(false);
    await signOutUser();
    if (pathname === "/account" || pathname === "/admin") {
      router.push("/");
    }
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="glass inline-flex items-center gap-2 border border-white/30 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
      >
        <User size={12} strokeWidth={1.6} />
        <span className="max-w-[110px] truncate">{label}</span>
        <ChevronDown
          size={11}
          strokeWidth={1.6}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="glass absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-white/25 bg-black/95 shadow-2xl backdrop-blur-md"
        >
          <div className="border-b border-hairline px-4 py-3">
            <p className="truncate font-mono text-xs text-white">@{label}</p>
            <p className="mt-0.5 truncate text-[11px] text-ash">{user.email}</p>
            <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
              {isAdmin ? "ADMIN CLEARANCE" : user.emailVerified ? "VERIFIED MEMBER" : "EMAIL UNVERIFIED"}
            </p>
          </div>

          <div className="p-1.5">
            <Link
              href="/account"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <User size={13} strokeWidth={1.6} />
              My Account
            </Link>

            {isAdmin && (
              <Link
                href="/admin"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                <Shield size={13} strokeWidth={1.6} />
                Admin Console
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/admin/tickets"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                <LifeBuoy size={13} strokeWidth={1.6} />
                Help Desk Tickets
              </Link>
            )}

            <button
              type="button"
              role="menuitem"
              onClick={handleSignOut}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 transition-colors hover:bg-white/[0.08] hover:text-white"
            >
              <LogOut size={13} strokeWidth={1.6} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
