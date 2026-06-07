import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--foreground)] pb-20 pt-14 text-white lg:pb-10">
      <div className="container-shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--primary)] text-xl font-black">{siteConfig.logoText}</span>
            <div>
              <h2 className="text-2xl font-black">{siteConfig.restaurantName}</h2>
              <p className="text-sm text-white/70">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/72">{siteConfig.description}</p>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[var(--secondary)]">Made for restaurants that sell more online</p>
        </div>
        <div>
          <h3 className="mb-4 font-black">Quick links</h3>
          <div className="grid gap-2 text-sm text-white/75">
            {["Menu", "Offers", "Rewards", "Catering", "Locations", "About", "Contact", "Admin"].map((label) => (
              <Link key={label} href={label === "Admin" ? "/admin" : `/${label.toLowerCase()}`}>
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">Locations</h3>
          <div className="grid gap-2 text-sm text-white/75">
            {locations.slice(0, 5).map((location) => (
              <Link key={location.id} href="/locations">
                {location.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-black">Contact</h3>
          <div className="grid gap-3 text-sm text-white/75">
            <a className="flex items-center gap-2" href={`tel:${siteConfig.phone}`}><Phone className="h-4 w-4" />{siteConfig.phone}</a>
            <a className="flex items-center gap-2" href={`mailto:${siteConfig.email}`}><Mail className="h-4 w-4" />{siteConfig.email}</a>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{siteConfig.mainAddress}</span>
            <div className="mt-2 flex gap-2">
              <a className="rounded-full bg-white/10 p-2" href={siteConfig.socialLinks.instagram} aria-label="Instagram"><Camera className="h-4 w-4" /></a>
              <a className="rounded-full bg-white/10 p-2" href={siteConfig.socialLinks.facebook} aria-label="Facebook"><MessageCircle className="h-4 w-4" /></a>
              <a className="rounded-full bg-white/10 p-2" href={siteConfig.socialLinks.tiktok} aria-label="TikTok"><Send className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="container-shell mt-10 border-t border-white/10 pt-6 text-xs text-white/55">
        Copyright {new Date().getFullYear()} {siteConfig.restaurantName}. Demo template. Privacy, Terms, Accessibility.
      </div>
    </footer>
  );
}
