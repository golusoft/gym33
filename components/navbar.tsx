"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Phone, X, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks, site, telLink } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
          : "bg-gradient-to-b from-black/60 to-transparent backdrop-blur-sm"
      )}
    >
      <div className="container flex h-20 items-center justify-between gap-6">
        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="The Fitness Zone home"
        >
          <span className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-neon-red/40 bg-black shadow-neon-soft transition-all group-hover:shadow-neon">
            <Dumbbell className="h-5 w-5 text-neon-red" />
            <span className="absolute inset-0 rounded-xl bg-neon-red/10 opacity-0 transition group-hover:opacity-100" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-[0.18em] text-white">
              THE FITNESS
            </span>
            <span className="font-display text-sm tracking-[0.5em] text-neon-red">
              ZONE
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors",
                  active
                    ? "text-white"
                    : "text-muted-foreground hover:text-white"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-neon-red/40 bg-neon-red/10 shadow-[0_0_20px_rgba(255,45,45,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={telLink}
            className="flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-neon-red"
            aria-label={`Call ${site.phone}`}
          >
            <Phone className="h-4 w-4 text-neon-red" />
            <span className="hidden xl:inline">{site.phone}</span>
          </a>
          <Button asChild size="sm">
            <Link href="/membership">Join Now</Link>
          </Button>
        </div>

        {/* Mobile toggler */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white backdrop-blur-md lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black/85 backdrop-blur-2xl lg:hidden"
          >
            <div className="container flex flex-col gap-1 py-6">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-semibold uppercase tracking-wider transition-colors",
                      active
                        ? "border border-neon-red/40 bg-neon-red/10 text-white"
                        : "text-muted-foreground hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button asChild variant="ghost" size="sm">
                  <a href={telLink}>
                    <Phone className="h-4 w-4" /> Call
                  </a>
                </Button>
                <Button asChild size="sm">
                  <Link href="/membership">Join Now</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
