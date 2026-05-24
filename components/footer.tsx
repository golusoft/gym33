import Link from "next/link";
import {
  Dumbbell,
  Facebook,
  Instagram,
  MapPin,
  Phone,
  Youtube,
  Mail,
  Clock,
  Star,
} from "lucide-react";
import { navLinks, site, telLink, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-black to-[#070707]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-neon-red/60 to-transparent"
      />

      <div className="container relative grid gap-12 py-20 lg:grid-cols-5">
        {/* Brand block */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-neon-red/40 bg-black shadow-neon-soft">
              <Dumbbell className="h-6 w-6 text-neon-red" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.18em] text-white">
                THE FITNESS
              </span>
              <span className="font-display text-base tracking-[0.5em] text-neon-red">
                ZONE
              </span>
            </div>
          </Link>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Sheikhpura&apos;s most premium unisex fitness destination — built
            for those who refuse to settle. World-class equipment, certified
            coaches, and a community engineered for transformation.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-amber-400/20 bg-amber-400/5 px-4 py-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-amber-300">
              {site.rating} / 5
            </span>
            <span className="text-xs text-muted-foreground">
              · {site.reviews} Google reviews
            </span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all hover:border-neon-red/50 hover:text-neon-red hover:shadow-neon-soft"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all hover:border-neon-red/50 hover:text-neon-red hover:shadow-neon-soft"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted-foreground transition-all hover:border-neon-red/50 hover:text-neon-red hover:shadow-neon-soft"
            >
              <Youtube className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.3em] text-white">
            Explore
          </h3>
          <ul className="mt-6 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-neon-red"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programs */}
        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.3em] text-white">
            Programs
          </h3>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li>Weight Loss</li>
            <li>Muscle Building</li>
            <li>Strength Training</li>
            <li>Personal Training</li>
            <li>Cardio &amp; HIIT</li>
            <li>Body Recomposition</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-display text-sm uppercase tracking-[0.3em] text-white">
            Contact
          </h3>
          <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
              <span>{site.address.full}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
              <a
                href={telLink}
                className="transition-colors hover:text-white"
              >
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp Us
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
              <div className="leading-relaxed">
                <div>Mon–Fri: {site.hours.weekdays}</div>
                <div>Sat–Sun: {site.hours.weekends}</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.3em]">
            Crafted with discipline · Sheikhpura, Bihar
          </p>
        </div>
      </div>
    </footer>
  );
}
