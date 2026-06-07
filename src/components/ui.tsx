"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Copy, Minus, Plus, Search, Star, X } from "lucide-react";
import { useState } from "react";
import { useCart, useToast } from "@/context/AppProviders";
import { money, saveRecord, uid } from "@/lib/utils";
import type { MenuItem, Offer } from "@/types";

export function CTAButton({
  href,
  children,
  variant = "primary",
  onClick,
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  onClick?: () => void;
}) {
  const className =
    variant === "primary"
      ? "bg-[var(--primary)] text-white hover:bg-[var(--primary-dark)]"
      : variant === "secondary"
        ? "bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[#c79537]"
        : "border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] hover:border-[var(--accent)]";
  const base = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-black transition ${className}`;
  if (href) return <Link className={base} href={href}>{children}</Link>;
  return <button className={base} onClick={onClick}>{children}</button>;
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-9 max-w-2xl text-center">
      {eyebrow && <p className="mb-2 text-sm font-black uppercase tracking-[0.16em] text-[var(--primary)]">{eyebrow}</p>}
      <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-3 text-[var(--muted)]">{text}</p>}
    </div>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-[rgba(8,117,109,0.18)] bg-[rgba(8,117,109,0.1)] px-3 py-1 text-xs font-black text-[var(--foreground)]">{children}</span>;
}

export function Modal({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <>
      <button className="fixed inset-0 z-40 bg-black/40" onClick={onClose} aria-label="Close modal overlay" />
      <div className="fixed left-1/2 top-1/2 z-50 max-h-[90dvh] w-[min(640px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-xl bg-[var(--card)] p-5 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-2xl font-black">{title}</h3>
          <button className="rounded-full border border-[var(--border)] p-2" onClick={onClose} aria-label="Close modal"><X className="h-5 w-5" /></button>
        </div>
        {children}
      </div>
    </>
  );
}

export function QuantitySelector({ value, setValue }: { value: number; setValue: (value: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-white">
      <button className="p-3" onClick={() => setValue(Math.max(1, value - 1))} aria-label="Decrease"><Minus className="h-4 w-4" /></button>
      <span className="min-w-10 text-center font-black">{value}</span>
      <button className="p-3" onClick={() => setValue(value + 1)} aria-label="Increase"><Plus className="h-4 w-4" /></button>
    </div>
  );
}

export function MenuCard({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  const cart = useCart();
  const [open, setOpen] = useState(false);
  return (
    <>
      <article className="food-card overflow-hidden rounded-lg transition hover:-translate-y-1">
        <div className={`relative w-full ${compact ? "h-40" : "h-52"}`}>
          <Image src={item.image} alt={item.name} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="p-4">
          <div className="mb-2 flex flex-wrap gap-2">
            {(item.tags.length ? item.tags : ["Fresh"]).slice(0, 3).map((tag) => <Badge key={tag}>{tag}</Badge>)}
          </div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-black">{item.name}</h3>
            <strong>{money(item.price)}</strong>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">{item.description}</p>
          <div className="mt-4 flex gap-2">
            <CTAButton onClick={() => cart.addItem(item)}>Add to Cart</CTAButton>
            <CTAButton variant="ghost" onClick={() => setOpen(true)}>Customize</CTAButton>
          </div>
        </div>
      </article>
      <CustomizeModal item={item} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function CustomizeModal({ item, open, onClose }: { item: MenuItem; open: boolean; onClose: () => void }) {
  const cart = useCart();
  const [size, setSize] = useState(item.customization.sizes[0].name);
  const [spice, setSpice] = useState(item.customization.spiceLevels[Math.min(item.spiceLevel, 3)]);
  const [extras, setExtras] = useState<string[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);
  const [instructions, setInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  const toggle = (value: string, list: string[], setList: (value: string[]) => void) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  return (
    <Modal open={open} title={`Customize ${item.name}`} onClose={onClose}>
      <div className="grid gap-5">
        <Field label="Size">
          <select className="w-full rounded-lg border border-[var(--border)] bg-white p-3" value={size} onChange={(event) => setSize(event.target.value)}>
            {item.customization.sizes.map((option) => <option key={option.name}>{option.name}{option.priceDelta ? ` (+${money(option.priceDelta)})` : ""}</option>)}
          </select>
        </Field>
        <Field label="Spice level">
          <select className="w-full rounded-lg border border-[var(--border)] bg-white p-3" value={spice} onChange={(event) => setSpice(event.target.value)}>
            {item.customization.spiceLevels.map((option) => <option key={option}>{option}</option>)}
          </select>
        </Field>
        <CheckboxGroup title="Extras" values={item.customization.extras.map((extra) => `${extra.name} (+${money(extra.price)})`)} selected={extras.map((extra) => {
          const match = item.customization.extras.find((option) => option.name === extra);
          return match ? `${match.name} (+${money(match.price)})` : extra;
        })} onToggle={(label) => toggle(label.split(" (+")[0], extras, setExtras)} />
        <CheckboxGroup title="Remove ingredients" values={item.customization.removableIngredients} selected={removed} onToggle={(value) => toggle(value, removed, setRemoved)} />
        <Field label="Special instructions">
          <textarea className="min-h-24 w-full rounded-lg border border-[var(--border)] bg-white p-3" value={instructions} onChange={(event) => setInstructions(event.target.value)} />
        </Field>
        <div className="flex items-center justify-between gap-3">
          <QuantitySelector value={quantity} setValue={setQuantity} />
          <CTAButton
            onClick={() => {
              cart.addItem(item, { size, spice, extras, removed, instructions }, quantity);
              onClose();
            }}
          >
            Add {quantity} to Cart
          </CTAButton>
        </div>
      </div>
    </Modal>
  );
}

function CheckboxGroup({ title, values, selected, onToggle }: { title: string; values: string[]; selected: string[]; onToggle: (value: string) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-black">{title}</p>
      <div className="flex flex-wrap gap-2">
        {values.map((value) => (
          <button key={value} type="button" onClick={() => onToggle(value)} className={`rounded-full border px-3 py-2 text-sm font-bold ${selected.includes(value) ? "border-[var(--primary)] bg-[rgba(201,52,37,0.1)] text-[var(--primary)]" : "border-[var(--border)] bg-white"}`}>
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}

export function OfferCard({ offer }: { offer: Offer }) {
  const { toast } = useToast();
  return (
    <article className="food-card rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <Badge>{offer.discountLabel}</Badge>
        <span className="text-xs font-black text-[var(--primary)]">{offer.expiry}</span>
      </div>
      <h3 className="mt-4 text-2xl font-black">{offer.title}</h3>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{offer.description}</p>
      <p className="mt-4 rounded-lg bg-white p-3 font-mono text-sm font-black">{offer.code}</p>
      <p className="mt-2 text-xs text-[var(--muted)]">{offer.terms}</p>
      <button
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--foreground)] px-4 py-3 text-sm font-black text-white"
        onClick={() => {
          navigator.clipboard?.writeText(offer.code);
          toast(`Promo ${offer.code} copied`);
        }}
      >
        <Copy className="h-4 w-4" /> Copy code
      </button>
    </article>
  );
}

export function ReviewCard({ review }: { review: { name: string; rating: number; text: string } }) {
  return (
    <article className="food-card rounded-lg p-5">
      <div className="mb-3 flex gap-1 text-[var(--secondary)]">
        {Array.from({ length: review.rating }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
      </div>
      <p className="text-sm leading-6 text-[var(--muted)]">&ldquo;{review.text}&rdquo;</p>
      <p className="mt-4 font-black">{review.name}</p>
    </article>
  );
}

export function LocationCard({ location }: { location: { id: string; name: string; address: string; phone: string; hours: string; openNow: boolean; orderLink: string; directionsLink: string; amenities?: string[] } }) {
  return (
    <article className="food-card rounded-lg p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-black">{location.name}</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">{location.address}</p>
        </div>
        <Badge>{location.openNow ? "Open now" : "Closed"}</Badge>
      </div>
      <p className="mt-4 text-sm font-bold">{location.hours}</p>
      {location.amenities && <p className="mt-2 text-xs text-[var(--muted)]">{location.amenities.join(" / ")}</p>}
      <div className="mt-5 flex flex-wrap gap-2">
        <CTAButton href={location.orderLink}>Order Here</CTAButton>
        <CTAButton variant="ghost" href={location.directionsLink}>Directions</CTAButton>
        <CTAButton variant="ghost" href={`tel:${location.phone}`}>Call</CTAButton>
      </div>
    </article>
  );
}

export function FAQAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-[var(--border)] overflow-hidden rounded-lg border border-[var(--border)] bg-white">
      {faqs.map((faq, index) => (
        <div key={faq.q}>
          <button className="flex w-full items-center justify-between gap-4 p-5 text-left font-black" onClick={() => setOpen(open === index ? -1 : index)}>
            {faq.q}<ChevronDown className={`h-5 w-5 transition ${open === index ? "rotate-180" : ""}`} />
          </button>
          {open === index && <p className="px-5 pb-5 text-sm leading-6 text-[var(--muted)]">{faq.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-[var(--border)] bg-white p-8 text-center">
      <Search className="mx-auto mb-3 h-8 w-8 text-[var(--primary)]" />
      <h3 className="text-xl font-black">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-black">{label}</span>
      {children}
      {error && <span className="mt-1 block text-sm font-bold text-[var(--primary)]">{error}</span>}
    </label>
  );
}

export function DemoForm({
  storageKey,
  submitLabel,
  success,
  fields,
}: {
  storageKey: string;
  submitLabel: string;
  success: string;
  fields: { name: string; label: string; type?: string; options?: string[]; required?: boolean; textarea?: boolean }[];
}) {
  const { toast } = useToast();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const nextErrors: Record<string, string> = {};
    fields.forEach((field) => {
      const value = String(formData.get(field.name) || "").trim();
      if (field.required && !value) nextErrors[field.name] = "Please fill this in.";
      if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) nextErrors[field.name] = "Enter a valid email.";
      if (field.name.toLowerCase().includes("phone") && value && !/^[0-9+\-() ]{7,}$/.test(value)) nextErrors[field.name] = "Enter a valid phone number.";
    });
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    const record = Object.fromEntries(formData.entries());
    const id = uid(storageKey.replace("urban-bites-", ""));
    saveRecord(storageKey, { ...record, id });
    setErrors({});
    setDone(`${success} Reference: ${id}`);
    toast(success);
    form.reset();
  }

  return (
    <form onSubmit={submit} className="food-card rounded-lg p-5">
      <div className="grid gap-4 md:grid-cols-2">
        {fields.map((field) => (
          <Field key={field.name} label={field.label} error={errors[field.name]}>
            {field.options ? (
              <select name={field.name} className="w-full rounded-lg border border-[var(--border)] bg-white p-3">
                <option value="">Select</option>
                {field.options.map((option) => <option key={option}>{option}</option>)}
              </select>
            ) : field.textarea ? (
              <textarea name={field.name} className="min-h-28 w-full rounded-lg border border-[var(--border)] bg-white p-3" />
            ) : (
              <input name={field.name} type={field.type || "text"} className="w-full rounded-lg border border-[var(--border)] bg-white p-3" />
            )}
          </Field>
        ))}
      </div>
      {done && <p className="mt-4 rounded-lg bg-[rgba(47,143,91,0.12)] p-3 text-sm font-bold text-[var(--accent)]">{done}</p>}
      <button className="mt-5 rounded-full bg-[var(--primary)] px-6 py-3 font-black text-white">{submitLabel}</button>
    </form>
  );
}
