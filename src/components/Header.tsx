"use client";

import Link from "next/link";
import { CalendarCheck, Home, MapPin, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/siteConfig";
import { useCart, useLocation } from "@/context/AppProviders";

const nav = [
  ["Menu", "/menu"],
  ["Offers", "/offers"],
  ["Rewards", "/rewards"],
  ["Catering", "/catering"],
  ["Locations", "/locations"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const cart = useCart();
  const { selectedLocation, setSelectedLocationId } = useLocation();

  return (
    <>
      <div className="bg-[var(--foreground)] text-white">
        <div className="container-shell flex items-center justify-between gap-3 py-2 text-xs font-bold sm:text-sm">
          <span>{siteConfig.announcement}</span>
          <Link className="rounded-full bg-[var(--secondary)] px-3 py-1 text-[var(--foreground)]" href="/offers">
            View Offers
          </Link>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[rgba(255,248,239,0.92)] backdrop-blur">
        <div className="container-shell flex items-center justify-between gap-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--primary)] text-lg font-black text-white">
              {siteConfig.logoText}
            </span>
            <span>
              <span className="block text-lg font-black leading-5">{siteConfig.restaurantName}</span>
              <span className="block text-xs font-bold text-[var(--muted)]">{siteConfig.tagline}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-bold lg:flex">
            {nav.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-[var(--primary)]">
                {label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <button
              onClick={() => cart.setCartOpen(true)}
              className="relative rounded-full border border-[var(--border)] p-3"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {cart.count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[var(--secondary)] text-xs font-black">
                  {cart.count}
                </span>
              )}
            </button>
            <Link className="rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-black text-white" href="/menu">
              Order Now
            </Link>
            <Link className="rounded-full border border-[var(--primary)] px-5 py-3 text-sm font-black text-[var(--primary)]" href="/reserve">
              Reserve
            </Link>
          </div>
          <button className="rounded-full border border-[var(--border)] p-3 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
        <div className="container-shell flex flex-wrap items-center gap-2 pb-3 text-xs font-bold text-[var(--muted)]">
          <MapPin className="h-4 w-4 text-[var(--primary)]" />
          <span>Ordering from:</span>
          <select
            value={selectedLocation.id}
            onChange={(event) => setSelectedLocationId(event.target.value)}
            className="rounded-full border border-[var(--border)] bg-white px-3 py-2 font-bold text-[var(--foreground)]"
            aria-label="Select ordering location"
          >
            {locations.map((location) => (
              <option key={location.id} value={location.id}>
                {location.name}
              </option>
            ))}
          </select>
        </div>
      </header>
      {open && (
        <>
          <button className="fixed inset-0 z-40 bg-black/35 lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu overlay" />
          <aside className="fixed right-0 top-0 z-50 h-dvh w-[min(360px,90vw)] bg-[var(--card)] p-5 shadow-2xl lg:hidden">
              <div className="flex items-center justify-between">
                <strong className="text-xl">{siteConfig.restaurantName}</strong>
                <button className="rounded-full border border-[var(--border)] p-2" onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-8 grid gap-3">
                {nav.map(([label, href]) => (
                  <Link key={href} onClick={() => setOpen(false)} href={href} className="rounded-lg border border-[var(--border)] px-4 py-3 font-bold">
                    {label}
                  </Link>
                ))}
              </div>
          </aside>
        </>
      )}
      <nav className="fixed bottom-0 left-0 right-0 z-30 grid grid-cols-4 border-t border-[var(--border)] bg-[var(--card)] p-2 text-xs font-black shadow-2xl lg:hidden">
        <Link className="flex flex-col items-center gap-1 rounded-lg p-2" href="/menu"><ShoppingBag className="h-5 w-5" />Order</Link>
        <Link className="flex flex-col items-center gap-1 rounded-lg p-2" href="/reserve"><CalendarCheck className="h-5 w-5" />Reserve</Link>
        <a className="flex flex-col items-center gap-1 rounded-lg p-2" href={`tel:${siteConfig.phone}`}><Phone className="h-5 w-5" />Call</a>
        <a className="flex flex-col items-center gap-1 rounded-lg p-2" href={selectedLocation.directionsLink}><Home className="h-5 w-5" />Directions</a>
      </nav>
    </>
  );
}
