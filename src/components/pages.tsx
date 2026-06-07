"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Check, Download, Gift, MapPin, PartyPopper, Printer, Search, ShieldCheck, Trash2 } from "lucide-react";
import { cateringPackages } from "@/data/catering";
import { faqs } from "@/data/faqs";
import { locations } from "@/data/locations";
import { bestSellers, menuCategories, menuItems } from "@/data/menu";
import { offers } from "@/data/offers";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/siteConfig";
import { socialFeed } from "@/data/socialFeed";
import { useCart, useLocation, useToast } from "@/context/AppProviders";
import { getRecords, money, readJson, saveRecord, uid, writeJson } from "@/lib/utils";
import type { CartItem, MenuCategory, StoredRecord } from "@/types";
import { Badge, CTAButton, DemoForm, EmptyState, FAQAccordion, Field, LocationCard, MenuCard, OfferCard, ReviewCard, SectionHeading } from "@/components/ui";

type SavedOrder = StoredRecord & {
  orderNumber: string;
  customer: {
    name?: string;
  };
  selectedLocation: {
    name: string;
  };
  items: CartItem[];
  total: number;
  estimatedReadyTime: string;
};

const adminRecordKeys = [
  ["Orders", "urban-bites-orders"],
  ["Reservations", "urban-bites-reservations"],
  ["Catering inquiries", "urban-bites-catering"],
  ["Contact messages", "urban-bites-contact"],
  ["Newsletter signups", "urban-bites-newsletter"],
  ["Rewards members", "urban-bites-rewards"],
] as const;

const heroImage = "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1800&q=85";

const contentHeroImages: Record<string, string> = {
  About: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=1400&q=85",
  "Business inquiry": "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=85",
};

export function HomePage() {
  const { toast } = useToast();
  const { selectedLocation } = useLocation();
  return (
    <main>
      <section className="container-shell grid min-h-[calc(100dvh-150px)] items-center gap-10 py-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <Badge>{siteConfig.cuisineType}</Badge>
          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.96] tracking-tight sm:text-6xl lg:text-7xl">
            A premium restaurant experience that sells before they arrive.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)]">
            Built for restaurants that need online ordering, reservations, catering leads, rewards, reviews, and locations to feel polished from the first click.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href={selectedLocation.orderLink}>Order Now</CTAButton>
            <CTAButton href="/reserve" variant="secondary">Reserve a Table</CTAButton>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 text-sm font-bold sm:grid-cols-4">
            {["Revenue-ready", "Pickup & delivery", "Catering leads", "Multi-location"].map((item) => (
              <span key={item} className="flex items-center gap-2 rounded-full bg-white px-3 py-2"><Check className="h-4 w-4 text-[var(--accent)]" />{item}</span>
            ))}
          </div>
        </div>
        <div className="hero-media relative min-h-[520px] overflow-hidden rounded-xl">
          <Image src={heroImage} alt="Premium restaurant dining room with plated food" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,18,16,0.08),rgba(12,18,16,0.55))]" />
          <div className="absolute left-5 top-5 rounded-lg border border-white/20 bg-black/36 px-4 py-3 text-sm font-black text-white backdrop-blur">
            Premium ordering demo
          </div>
          <div className="absolute inset-x-5 bottom-5 grid gap-3 sm:grid-cols-3">
            {["4.8 average rating", "10k+ happy customers", "Ready in 20-30 min"].map((text) => (
              <div key={text} className="rounded-lg bg-white/92 p-4 font-black shadow-xl">{text}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-14">
        <SectionHeading eyebrow="Best sellers" title="A menu experience built to convert" text="Optimized cards, clean ordering actions, premium food imagery, and flexible categories for burgers, pizza, desi, BBQ, bakery, cafe, or casual dining concepts." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{bestSellers.map((item) => <MenuCard key={item.id} item={item} compact />)}</div>
      </section>

      <section className="bg-[var(--foreground)] py-16 text-white">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Badge>Our story</Badge>
            <h2 className="mt-5 text-4xl font-black">Designed like a custom restaurant platform.</h2>
            <p className="mt-4 leading-7 text-white/72">Every section is built to help owners sell: ordering, trust, catering leads, rewards, locations, and repeat visits.</p>
            <CTAButton href="/about" variant="secondary">Our Story</CTAButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Conversion-focused", "Mobile-first", "Owner-ready"].map((item) => <div key={item} className="rounded-lg border border-white/10 bg-white/8 p-5 text-xl font-black">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Limited time" title="Offers built to convert" />
        <div className="grid gap-5 md:grid-cols-3">{offers.slice(0, 3).map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div>
      </section>

      <section className="container-shell grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Badge>Rewards</Badge>
          <h2 className="mt-4 text-4xl font-black">Earn points every time you order.</h2>
          <p className="mt-4 text-[var(--muted)]">Demo loyalty data is stored locally so owners can see the experience without paid systems.</p>
          <div className="mt-6 grid gap-3">
            {["Free drink at 250 points", "Free dessert at 500 points", "Free main at 1000 points"].map((item) => <div key={item} className="food-card rounded-lg p-4 font-bold"><Gift className="mr-2 inline h-4 w-4 text-[var(--primary)]" />{item}</div>)}
          </div>
        </div>
        <DemoForm
          storageKey="urban-bites-rewards"
          submitLabel="Join Rewards"
          success="Rewards signup saved"
          fields={[
            { name: "name", label: "Name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone", required: true },
          ]}
        />
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Reviews" title="Real trust signals for restaurant owners" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{reviews.slice(0, 8).map((review) => <ReviewCard key={review.id} review={review} />)}</div>
      </section>

      <section className="container-shell grid gap-8 py-16 lg:grid-cols-2">
        <div className="food-card rounded-xl p-8">
          <PartyPopper className="h-10 w-10 text-[var(--primary)]" />
          <h2 className="mt-4 text-4xl font-black">Big event? We have got the food.</h2>
          <p className="mt-4 text-[var(--muted)]">Birthdays, offices, weddings, school events, family dinners, and everything in between.</p>
          <CTAButton href="/catering">Request Catering</CTAButton>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {["10-20 guests", "25-50 guests", "Setup available", "Vegetarian options"].map((item) => <div key={item} className="rounded-lg bg-white p-5 text-xl font-black">{item}</div>)}
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Social" title="A mock feed without API lock-in" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {socialFeed.map((post) => (
            <div key={post.id} className="relative aspect-square overflow-hidden rounded-lg">
              <Image src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-6 text-center"><CTAButton href={siteConfig.socialLinks.instagram} variant="ghost">Follow us on Instagram</CTAButton></div>
      </section>

      <section className="container-shell py-16">
        <SectionHeading eyebrow="Locations" title="Order, call, or get directions fast" />
        <div className="grid gap-5 md:grid-cols-3">{locations.slice(0, 3).map((location) => <LocationCard key={location.id} location={location} />)}</div>
        <div className="mt-6 text-center"><CTAButton href="/locations" variant="secondary">View all locations</CTAButton></div>
      </section>

      <section className="container-shell py-16">
        <div className="food-card grid gap-5 rounded-xl p-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-black">Join the VIP club</h2>
            <p className="mt-2 text-[var(--muted)]">Get offers, menu drops, and event notes.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              saveRecord("urban-bites-newsletter", { id: uid("newsletter"), email: String(form.get("email") || "") });
              toast("Newsletter signup saved");
              event.currentTarget.reset();
            }}
            className="flex gap-2"
          >
            <input name="email" type="email" required placeholder="Email address" className="min-w-0 rounded-full border border-[var(--border)] bg-white px-4 py-3" />
            <button className="rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white">Join</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export function MenuPage() {
  const cart = useCart();
  const [category, setCategory] = useState<MenuCategory | "All">("All");
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<string[]>([]);
  const [sort, setSort] = useState("Popular");
  const [maxPrice, setMaxPrice] = useState(30);

  const filtered = useMemo(() => {
    let items = menuItems.filter((item) => category === "All" || item.category === category);
    items = items.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase()));
    items = items.filter((item) => item.price <= maxPrice);
    filters.forEach((filter) => {
      items = items.filter((item) => {
        if (filter === "Vegetarian") return item.isVegetarian;
        if (filter === "Vegan") return item.isVegan;
        if (filter === "Spicy") return item.spiceLevel > 1;
        if (filter === "Popular") return item.isPopular;
        if (filter === "New") return item.isNew;
        return true;
      });
    });
    return [...items].sort((a, b) => {
      if (sort === "Price low to high") return a.price - b.price;
      if (sort === "Price high to low") return b.price - a.price;
      return Number(b.isPopular) - Number(a.isPopular);
    });
  }, [category, query, filters, sort, maxPrice]);

  const toggle = (filter: string) => setFilters((current) => current.includes(filter) ? current.filter((item) => item !== filter) : [...current, filter]);

  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Menu" title="Made for every craving" text="Search, filter, customize, and add demo items to the local cart." />
      <div className="sticky top-[118px] z-20 mb-8 rounded-xl border border-[var(--border)] bg-[rgba(255,248,239,0.94)] p-4 backdrop-blur">
        <div className="flex gap-2 overflow-auto pb-2 scrollbar-hide">
          {["All", ...menuCategories].map((cat) => (
            <button key={cat} onClick={() => setCategory(cat as MenuCategory | "All")} className={`shrink-0 rounded-full px-4 py-2 text-sm font-black ${category === cat ? "bg-[var(--primary)] text-white" : "bg-white"}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_auto_auto]">
          <label className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search menu" className="w-full rounded-full border border-[var(--border)] bg-white py-3 pl-10 pr-4" />
          </label>
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-full border border-[var(--border)] bg-white px-4 py-3">
            {["Popular", "Price low to high", "Price high to low"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <label className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-bold">
            Under {money(maxPrice)}
            <input type="range" min="5" max="35" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} />
          </label>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {["Vegetarian", "Vegan", "Spicy", "Popular", "New"].map((filter) => (
            <button key={filter} onClick={() => toggle(filter)} className={`rounded-full border px-3 py-2 text-xs font-black ${filters.includes(filter) ? "border-[var(--primary)] bg-[rgba(201,52,37,0.1)] text-[var(--primary)]" : "border-[var(--border)] bg-white"}`}>
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_330px]">
        <div>{filtered.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map((item) => <MenuCard key={item.id} item={item} />)}</div> : <EmptyState title="No matching bites" text="Try a different category, search term, or price filter." />}</div>
        <aside className="hidden self-start rounded-xl border border-[var(--border)] bg-white p-5 lg:sticky lg:top-52 lg:block">
          <h2 className="text-2xl font-black">Cart</h2>
          {cart.items.length === 0 ? <p className="mt-4 text-sm text-[var(--muted)]">Your cart is empty. Add a favorite to start.</p> : (
            <div className="mt-4 space-y-3">
              {cart.items.slice(0, 5).map((item) => <div key={item.cartId} className="flex justify-between gap-3 text-sm"><span>{item.quantity}x {item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}
              <div className="border-t border-[var(--border)] pt-3 font-black">Subtotal {money(cart.subtotal)}</div>
            </div>
          )}
          <CTAButton href="/cart">View Cart</CTAButton>
        </aside>
      </div>
    </main>
  );
}

export function CartPage() {
  const cart = useCart();
  const tax = cart.subtotal * siteConfig.taxRate;
  const [tip, setTip] = useState(0);
  const [fulfillment, setFulfillment] = useState("Pickup");
  const [promo, setPromo] = useState("");
  const discount = promo.toUpperCase() === "WELCOME10" ? cart.subtotal * 0.1 : promo.toUpperCase() === "FAMILY15" && cart.subtotal > 45 ? cart.subtotal * 0.15 : 0;
  const total = cart.subtotal + tax + (fulfillment === "Delivery" ? siteConfig.deliveryFee : 0) + tip - discount;

  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Cart" title="Review your order" />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <CartItems items={cart.items} />
        <OrderSummary tax={tax} tip={tip} setTip={setTip} promo={promo} setPromo={setPromo} fulfillment={fulfillment} setFulfillment={setFulfillment} discount={discount} total={total} />
      </div>
    </main>
  );
}

function CartItems({ items }: { items: CartItem[] }) {
  const cart = useCart();
  if (!items.length) return <EmptyState title="Your cart is empty" text="Add menu items and they will appear here." action={<CTAButton href="/menu">Browse Menu</CTAButton>} />;
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.cartId} className="food-card grid gap-4 rounded-lg p-4 sm:grid-cols-[110px_1fr]">
          <Image src={item.image} alt="" width={112} height={112} className="h-28 w-full rounded-md object-cover sm:w-28" />
          <div>
            <div className="flex justify-between gap-3"><h3 className="text-xl font-black">{item.name}</h3><strong>{money(item.price * item.quantity)}</strong></div>
            <p className="mt-1 text-sm text-[var(--muted)]">{[item.customization.size, item.customization.spice, ...(item.customization.extras || [])].filter(Boolean).join(" / ") || "Regular"}</p>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex rounded-full border border-[var(--border)] bg-white">
                <button className="px-4 py-2" onClick={() => cart.updateQuantity(item.cartId, item.quantity - 1)}>-</button>
                <span className="px-2 py-2 font-black">{item.quantity}</span>
                <button className="px-4 py-2" onClick={() => cart.updateQuantity(item.cartId, item.quantity + 1)}>+</button>
              </div>
              <button className="flex items-center gap-2 text-sm font-black text-[var(--primary)]" onClick={() => cart.removeItem(item.cartId)}><Trash2 className="h-4 w-4" />Remove</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function OrderSummary({ tax, tip, setTip, promo, setPromo, fulfillment, setFulfillment, discount, total }: { tax: number; tip: number; setTip: (v: number) => void; promo: string; setPromo: (v: string) => void; fulfillment: string; setFulfillment: (v: string) => void; discount: number; total: number }) {
  const cart = useCart();
  return (
    <aside className="food-card self-start rounded-xl p-5 lg:sticky lg:top-40">
      <h2 className="text-2xl font-black">Order summary</h2>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {["Pickup", "Delivery"].map((item) => <button key={item} onClick={() => setFulfillment(item)} className={`rounded-full px-4 py-3 font-black ${fulfillment === item ? "bg-[var(--primary)] text-white" : "bg-white"}`}>{item}</button>)}
      </div>
      <div className="mt-5 space-y-3 text-sm">
        <div className="flex justify-between"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
        <div className="flex justify-between"><span>Tax</span><strong>{money(tax)}</strong></div>
        {fulfillment === "Delivery" && <div className="flex justify-between"><span>Delivery fee</span><strong>{money(siteConfig.deliveryFee)}</strong></div>}
        {tip > 0 && <div className="flex justify-between"><span>Tip</span><strong>{money(tip)}</strong></div>}
        {discount > 0 && <div className="flex justify-between text-[var(--accent)]"><span>Promo</span><strong>-{money(discount)}</strong></div>}
      </div>
      <div className="mt-5">
        <p className="mb-2 text-sm font-black">Tip</p>
        <div className="flex flex-wrap gap-2">
          {[0, 0.1, 0.15, 0.2].map((rate) => <button key={rate} onClick={() => setTip(cart.subtotal * rate)} className="rounded-full bg-white px-3 py-2 text-sm font-bold">{rate ? `${rate * 100}%` : "0%"}</button>)}
        </div>
      </div>
      <input value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Promo code" className="mt-5 w-full rounded-lg border border-[var(--border)] bg-white p-3" />
      <div className="mt-5 flex justify-between text-xl font-black"><span>Total</span><span>{money(Math.max(total, 0))}</span></div>
      <CTAButton href="/checkout">Continue to Checkout</CTAButton>
    </aside>
  );
}

export function CheckoutPage() {
  const cart = useCart();
  const { selectedLocation } = useLocation();
  const { toast } = useToast();
  const [fulfillment, setFulfillment] = useState("Pickup");
  const [error, setError] = useState("");
  const tax = cart.subtotal * siteConfig.taxRate;
  const total = cart.subtotal + tax + (fulfillment === "Delivery" ? siteConfig.deliveryFee : 0);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.items.length) {
      setError("Add items to your cart before placing an order.");
      return;
    }
    const form = new FormData(event.currentTarget);
    if (fulfillment === "Delivery" && !String(form.get("address") || "").trim()) {
      setError("Delivery address is required.");
      return;
    }
    const orderNumber = uid("order").toUpperCase();
    const order = {
      id: orderNumber,
      orderNumber,
      customer: Object.fromEntries(form.entries()),
      fulfillment,
      selectedLocation,
      items: cart.items,
      total,
      estimatedReadyTime: fulfillment === "Pickup" ? "20-30 minutes" : "35-50 minutes",
    };
    saveRecord("urban-bites-orders", order);
    writeJson("urban-bites-last-order", order);
    cart.clearCart();
    toast("Order placed");
    window.location.href = "/order-confirmation";
  }

  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Checkout" title="Mock checkout for demos" text="No real payments are collected. Stripe can be connected later through env variables." />
      <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="food-card rounded-xl p-5">
          <div className="mb-5 grid grid-cols-2 gap-2">
            {["Pickup", "Delivery"].map((item) => <button type="button" key={item} onClick={() => setFulfillment(item)} className={`rounded-full px-4 py-3 font-black ${fulfillment === item ? "bg-[var(--primary)] text-white" : "bg-white"}`}>{item}</button>)}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Customer name"><input name="name" required className="w-full rounded-lg border border-[var(--border)] bg-white p-3" /></Field>
            <Field label="Phone"><input name="phone" required className="w-full rounded-lg border border-[var(--border)] bg-white p-3" /></Field>
            <Field label="Email"><input name="email" type="email" required className="w-full rounded-lg border border-[var(--border)] bg-white p-3" /></Field>
            <Field label="Preferred time"><input name="time" type="time" className="w-full rounded-lg border border-[var(--border)] bg-white p-3" /></Field>
            {fulfillment === "Delivery" && <Field label="Delivery address"><input name="address" className="w-full rounded-lg border border-[var(--border)] bg-white p-3" /></Field>}
            <Field label="Payment method">
              <select name="paymentMethod" className="w-full rounded-lg border border-[var(--border)] bg-white p-3">
                {["Pay at counter", "Card placeholder", "Cash on delivery"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </Field>
            <Field label="Special instructions"><textarea name="instructions" className="min-h-28 w-full rounded-lg border border-[var(--border)] bg-white p-3 md:col-span-2" /></Field>
          </div>
          {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm font-bold text-[var(--primary)]">{error}</p>}
        </div>
        <aside className="food-card self-start rounded-xl p-5">
          <h2 className="text-2xl font-black">Due today</h2>
          <div className="mt-4 space-y-2 text-sm">
            {cart.items.map((item) => <div key={item.cartId} className="flex justify-between gap-3"><span>{item.quantity}x {item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}
          </div>
          <div className="mt-4 border-t border-[var(--border)] pt-4 text-xl font-black">{money(total)}</div>
          <button className="mt-5 w-full rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white">Place Order</button>
        </aside>
      </form>
    </main>
  );
}

export function OrderConfirmationPage() {
  const [order, setOrder] = useState<SavedOrder | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setOrder(readJson<SavedOrder | null>("urban-bites-last-order", null)), 0);
    return () => window.clearTimeout(timer);
  }, []);
  if (!order) return <main className="container-shell py-16"><EmptyState title="No recent order" text="Place a mock order to see the receipt flow." action={<CTAButton href="/menu">Start Order</CTAButton>} /></main>;
  return (
    <main className="container-shell py-12">
      <div className="food-card mx-auto max-w-3xl rounded-xl p-6">
        <div className="text-center">
          <ShieldCheck className="mx-auto h-12 w-12 text-[var(--accent)]" />
          <h1 className="mt-4 text-4xl font-black">Order confirmed</h1>
          <p className="mt-2 text-[var(--muted)]">Order number {order.orderNumber} is saved locally for demo purposes.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Info label="Location" value={order.selectedLocation.name} />
          <Info label="Ready time" value={order.estimatedReadyTime} />
          <Info label="Customer" value={order.customer.name || "Guest"} />
          <Info label="Total" value={money(order.total)} />
        </div>
        <div className="mt-6 space-y-2">{order.items.map((item: CartItem) => <div key={item.cartId} className="flex justify-between rounded-lg bg-white p-3"><span>{item.quantity}x {item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}</div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-5 py-3 font-black text-white"><Printer className="h-4 w-4" />Print receipt</button>
          <CTAButton href="/menu" variant="secondary">Start New Order</CTAButton>
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-white p-4"><p className="text-xs font-black uppercase tracking-[0.14em] text-[var(--muted)]">{label}</p><p className="mt-1 font-black">{value}</p></div>;
}

export function ReservePage() {
  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Reservations" title="Your table is waiting" text="Save a local demo reservation with a generated reference ID." />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <DemoForm storageKey="urban-bites-reservations" submitLabel="Reserve a Table" success="Reservation confirmed" fields={[
          { name: "date", label: "Date", type: "date", required: true },
          { name: "time", label: "Time", type: "time", required: true },
          { name: "partySize", label: "Party size", type: "number", required: true },
          { name: "location", label: "Location", options: locations.map((l) => l.name), required: true },
          { name: "name", label: "Name", required: true },
          { name: "phone", label: "Phone", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "occasion", label: "Occasion", options: ["Birthday", "Anniversary", "Business meal", "Family dinner", "Other"] },
          { name: "requests", label: "Special requests", textarea: true },
        ]} />
        <SidePanel title="Large groups" items={["Call us for parties over 12", "Mock unavailable times: 7:00 PM and 8:30 PM", "Birthday and anniversary notes included"]} />
      </div>
    </main>
  );
}

export function CateringPage() {
  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Catering" title="Catering for events, offices, birthdays, weddings, and family gatherings" />
      <div className="grid gap-4 md:grid-cols-5">{["Freshly prepared", "Custom packages", "Delivery or pickup", "Vegetarian options", "Setup available"].map((item) => <div key={item} className="food-card rounded-lg p-4 text-center font-black">{item}</div>)}</div>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{cateringPackages.map((pack) => <article key={pack.id} className="food-card rounded-lg p-5"><h3 className="text-xl font-black">{pack.title}</h3><p className="mt-2 text-sm font-bold text-[var(--primary)]">{pack.serves}</p><p className="mt-1 text-2xl font-black">{pack.priceRange}</p><ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">{pack.includes.map((item) => <li key={item}>- {item}</li>)}</ul><CTAButton href="#catering-form">Request package</CTAButton></article>)}</div>
      <div id="catering-form" className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <DemoForm storageKey="urban-bites-catering" submitLabel="Send Catering Inquiry" success="Catering inquiry saved" fields={[
          { name: "name", label: "Name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Phone", required: true },
          { name: "eventDate", label: "Event date", type: "date", required: true },
          { name: "eventType", label: "Event type", options: ["Office", "Birthday", "Wedding", "School", "Family", "Other"], required: true },
          { name: "guests", label: "Number of guests", type: "number", required: true },
          { name: "budget", label: "Budget range", options: ["Under $250", "$250-$500", "$500-$1000", "$1000+"] },
          { name: "method", label: "Delivery or pickup", options: ["Delivery", "Pickup"] },
          { name: "address", label: "Address" },
          { name: "message", label: "Message", textarea: true },
        ]} />
        <FAQAccordion faqs={faqs.slice(1, 5)} />
      </div>
    </main>
  );
}

export function LocationsPage() {
  const { setSelectedLocationId } = useLocation();
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const visible = locations.filter((location) => `${location.name} ${location.city} ${location.address}`.toLowerCase().includes(query.toLowerCase())).filter((location) => !openOnly || location.openNow);
  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Locations" title="Find your nearest kitchen" />
      <div className="mb-6 flex flex-wrap gap-3">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by city or area" className="min-w-[260px] flex-1 rounded-full border border-[var(--border)] bg-white px-4 py-3" />
        <button onClick={() => setOpenOnly(!openOnly)} className={`rounded-full px-5 py-3 font-black ${openOnly ? "bg-[var(--primary)] text-white" : "bg-white"}`}>Open now</button>
      </div>
      <div className="grid gap-5 md:grid-cols-2">{visible.map((location) => <div key={location.id} onClick={() => { setSelectedLocationId(location.id); toast(`${location.name} selected`); }}><LocationCard location={location} /></div>)}</div>
      <div className="mt-8 rounded-xl border border-[var(--border)] bg-[linear-gradient(135deg,#f4b94233,#2f8f5b26)] p-10 text-center font-black"><MapPin className="mx-auto mb-3 h-9 w-9 text-[var(--primary)]" />Google Maps placeholder. Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY for production maps.</div>
    </main>
  );
}

export function AboutPage() {
  return (
    <ContentLayout eyebrow="About" title="It started with one kitchen" text="Urban Bites is a placeholder brand built to show restaurant owners a polished online experience.">
      <div className="grid gap-5 md:grid-cols-3">{["Freshness", "Hospitality", "Speed", "Consistency", "Community", "Growth-ready"].map((item) => <div key={item} className="food-card rounded-lg p-5 text-xl font-black">{item}</div>)}</div>
      <Timeline items={["Started with a tiny kitchen", "Opened first location", "Expanded the menu", "Launched catering", "Ready for future growth"]} />
      <div className="flex flex-wrap gap-3"><CTAButton href="/menu">Order now</CTAButton><CTAButton href="/contact" variant="ghost">Join our team</CTAButton></div>
    </ContentLayout>
  );
}

export function ContactPage() {
  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Contact" title="Questions, feedback, catering, or business inquiries" />
      <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <DemoForm storageKey="urban-bites-contact" submitLabel="Send Message" success="Contact message saved" fields={[
          { name: "firstName", label: "First name", required: true },
          { name: "lastName", label: "Last name", required: true },
          { name: "email", label: "Email", type: "email", required: true },
          { name: "phone", label: "Phone" },
          { name: "reason", label: "Contact reason", options: ["General question", "Order issue", "Catering", "Franchise/business inquiry", "Job inquiry", "Feedback"], required: true },
          { name: "message", label: "Message", textarea: true, required: true },
          { name: "consent", label: "Consent checkbox", options: ["I agree to be contacted"] },
        ]} />
        <div className="space-y-5"><SidePanel title="Contact details" items={[siteConfig.phone, siteConfig.email, siteConfig.mainAddress, siteConfig.openingHours]} /><FAQAccordion faqs={faqs} /></div>
      </div>
    </main>
  );
}

export function OffersPage() {
  return <main className="container-shell py-10"><SectionHeading eyebrow="Offers" title="Deals that drive orders" /><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div></main>;
}

export function RewardsPage() {
  const [member, setMember] = useState<StoredRecord | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => setMember(getRecords<StoredRecord>("urban-bites-rewards")[0] || null), 0);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <main className="container-shell py-10">
      <SectionHeading eyebrow="Rewards" title="Good food earns good perks" />
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <SidePanel title="How points work" items={[`Earn ${siteConfig.rewardPointsRate} points per $1`, "Free drink at 250 points", "Free dessert at 500 points", "Free main at 1000 points"]} />
        {member ? <div className="food-card rounded-xl p-6"><h2 className="text-3xl font-black">Welcome back, {String(member.name || "Member")}</h2><p className="mt-3 text-5xl font-black text-[var(--primary)]">420 pts</p><p className="mt-3 text-[var(--muted)]">Recent activity: signup bonus, demo order points, birthday reward unlocked.</p></div> : <DemoForm storageKey="urban-bites-rewards" submitLabel="Join Rewards" success="Rewards signup saved" fields={[{ name: "name", label: "Name", required: true }, { name: "email", label: "Email", type: "email", required: true }, { name: "phone", label: "Phone", required: true }]} />}
      </div>
      <div className="mt-10"><FAQAccordion faqs={faqs.slice(0, 4)} /></div>
    </main>
  );
}

export function FranchisePage() {
  return (
    <ContentLayout eyebrow="Business inquiry" title="Grow with a restaurant brand built for modern food lovers" text="A generic franchise and partnership page that makes the template more sellable.">
      <div className="grid gap-5 md:grid-cols-3">{["Modern ordering", "Multi-location ready", "Catering leads", "Rewards database", "Admin demo", "SEO pages"].map((item) => <div key={item} className="food-card rounded-lg p-5 font-black">{item}</div>)}</div>
      <DemoForm storageKey="urban-bites-franchise" submitLabel="Send Business Inquiry" success="Business inquiry saved" fields={[
        { name: "name", label: "Name", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "phone", label: "Phone", required: true },
        { name: "city", label: "City", required: true },
        { name: "investmentRange", label: "Investment range", options: ["Under $100k", "$100k-$250k", "$250k-$500k", "$500k+"] },
        { name: "experience", label: "Experience", textarea: true },
        { name: "message", label: "Message", textarea: true },
      ]} />
    </ContentLayout>
  );
}

export function AdminPage() {
  const { toast } = useToast();
  const [data, setData] = useState<Record<string, StoredRecord[]>>({});
  const load = () => setData(Object.fromEntries(adminRecordKeys.map(([, key]) => [key, getRecords<StoredRecord>(key)])));
  useEffect(() => {
    const timer = window.setTimeout(load, 0);
    return () => window.clearTimeout(timer);
  }, []);
  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "urban-bites-demo-data.json";
    link.click();
    URL.revokeObjectURL(url);
    toast("Demo data exported");
  };
  return (
    <main className="container-shell py-10">
      <div className="mb-6 rounded-lg bg-[var(--foreground)] p-4 font-black text-white">Demo Admin Panel - connect to Supabase/Firebase for production.</div>
      <SectionHeading eyebrow="Admin" title="Local demo dashboard" />
      <div className="grid gap-4 md:grid-cols-3">{adminRecordKeys.map(([label, key]) => <div key={key} className="food-card rounded-lg p-5"><p className="text-sm font-bold text-[var(--muted)]">{label}</p><p className="mt-2 text-4xl font-black">{data[key]?.length || 0}</p></div>)}</div>
      <div className="mt-8 flex flex-wrap gap-3"><button onClick={exportData} className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white"><Download className="h-4 w-4" />Export JSON</button><button onClick={() => { adminRecordKeys.forEach(([, key]) => localStorage.removeItem(key)); load(); toast("Demo data cleared"); }} className="rounded-full border border-[var(--border)] bg-white px-5 py-3 font-black">Clear demo data</button></div>
      <div className="mt-8 space-y-8">{adminRecordKeys.map(([label, key]) => <AdminTable key={key} title={label} rows={data[key] || []} />)}</div>
    </main>
  );
}

function AdminTable({ title, rows }: { title: string; rows: StoredRecord[] }) {
  return (
    <section className="food-card overflow-auto rounded-lg p-5">
      <h2 className="mb-4 text-2xl font-black">{title}</h2>
      {rows.length === 0 ? <p className="text-sm text-[var(--muted)]">No demo records yet.</p> : (
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead><tr className="border-b border-[var(--border)]"><th className="py-3">ID</th><th>Created</th><th>Summary</th></tr></thead>
          <tbody>{rows.map((row) => <tr key={row.id} className="border-b border-[var(--border)]"><td className="py-3 font-mono">{row.id}</td><td>{new Date(row.createdAt).toLocaleString()}</td><td>{JSON.stringify(row).slice(0, 140)}</td></tr>)}</tbody>
        </table>
      )}
    </section>
  );
}

function SidePanel({ title, items }: { title: string; items: string[] }) {
  return <aside className="food-card rounded-xl p-6"><h2 className="text-2xl font-black">{title}</h2><div className="mt-4 grid gap-3">{items.map((item) => <div key={item} className="flex items-start gap-2 text-sm text-[var(--muted)]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />{item}</div>)}</div></aside>;
}

function Timeline({ items }: { items: string[] }) {
  return <div className="my-10 grid gap-4">{items.map((item, index) => <div key={item} className="food-card flex items-center gap-4 rounded-lg p-5"><span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--secondary)] font-black">{index + 1}</span><strong>{item}</strong></div>)}</div>;
}

function ContentLayout({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children: React.ReactNode }) {
  return (
    <main>
      <section className="container-shell grid min-h-[480px] items-center gap-8 py-10 lg:grid-cols-[1fr_0.9fr]">
        <div><Badge>{eyebrow}</Badge><h1 className="mt-5 text-5xl font-black leading-tight">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">{text}</p></div>
        <div className="hero-media relative min-h-[360px] overflow-hidden rounded-xl">
          <Image src={contentHeroImages[eyebrow] || heroImage} alt={`${eyebrow} restaurant scene`} fill sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,18,16,0.02),rgba(12,18,16,0.42))]" />
        </div>
      </section>
      <section className="container-shell py-10">{children}</section>
    </main>
  );
}
