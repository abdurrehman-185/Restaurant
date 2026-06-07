"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState } from "react";
import { CheckCircle, ShoppingBag, X } from "lucide-react";
import { locations } from "@/data/locations";
import { siteConfig } from "@/data/siteConfig";
import { cartIdentity, money, readJson, uid, writeJson } from "@/lib/utils";
import type { CartCustomization, CartItem, Location, MenuItem } from "@/types";

type Toast = { id: string; message: string };

type ToastContextValue = {
  toast: (message: string) => void;
};

type LocationContextValue = {
  selectedLocation: Location;
  setSelectedLocationId: (id: string) => void;
};

type CartContextValue = {
  items: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: MenuItem, customization?: CartCustomization, quantity?: number) => void;
  removeItem: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  count: number;
  subtotal: number;
};

const ToastContext = createContext<ToastContextValue | null>(null);
const LocationContext = createContext<LocationContextValue | null>(null);
const CartContext = createContext<CartContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [selectedLocationId, setSelectedLocationState] = useState(locations[0].id);
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSelectedLocationState(readJson("urban-bites-location", locations[0].id));
      setItems(readJson<CartItem[]>("urban-bites-cart", []));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => writeJson("urban-bites-location", selectedLocationId), [selectedLocationId]);
  useEffect(() => writeJson("urban-bites-cart", items), [items]);

  const toast = (message: string) => {
    const id = uid("toast");
    setToasts((current) => [...current, { id, message }]);
    window.setTimeout(() => setToasts((current) => current.filter((item) => item.id !== id)), 3200);
  };

  const addItem: CartContextValue["addItem"] = (menuItem, customization = {}, quantity = 1) => {
    const sizeDelta = menuItem.customization.sizes.find((size) => size.name === customization.size)?.priceDelta || 0;
    const extrasDelta = (customization.extras || []).reduce((sum, extraName) => {
      return sum + (menuItem.customization.extras.find((extra) => extra.name === extraName)?.price || 0);
    }, 0);
    const price = menuItem.price + sizeDelta + extrasDelta;
    const identity = cartIdentity({ id: menuItem.id, customization });
    setItems((current) => {
      const found = current.find((item) => item.cartId === identity);
      if (found) {
        return current.map((item) => (item.cartId === identity ? { ...item, quantity: item.quantity + quantity } : item));
      }
      return [
        ...current,
        {
          cartId: identity,
          menuItemId: menuItem.id,
          name: menuItem.name,
          image: menuItem.image,
          price,
          quantity,
          customization,
        },
      ];
    });
    toast(`${menuItem.name} added to cart`);
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((current) => current.filter((item) => item.cartId !== cartId));
      return;
    }
    setItems((current) => current.map((item) => (item.cartId === cartId ? { ...item, quantity } : item)));
  };

  const clearCart = () => {
    setItems([]);
    toast("Cart cleared");
  };

  const selectedLocation = locations.find((location) => location.id === selectedLocationId) || locations[0];
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const cartValue: CartContextValue = {
    items,
    isCartOpen,
    setCartOpen,
    addItem,
    removeItem: (cartId) => setItems((current) => current.filter((item) => item.cartId !== cartId)),
    updateQuantity,
    clearCart,
    count,
    subtotal,
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      <LocationContext.Provider value={{ selectedLocation, setSelectedLocationId: setSelectedLocationState }}>
        <CartContext.Provider value={cartValue}>
          {children}
          <CartDrawer />
          <div className="fixed right-4 top-20 z-50 flex w-[min(360px,calc(100vw-32px))] flex-col gap-3">
            {toasts.map((item) => (
              <div key={item.id} className="food-card flex items-center gap-3 rounded-lg p-4 text-sm font-semibold">
                <CheckCircle className="h-5 w-5 text-[var(--accent)]" />
                {item.message}
              </div>
            ))}
          </div>
        </CartContext.Provider>
      </LocationContext.Provider>
    </ToastContext.Provider>
  );
}

function CartDrawer() {
  const cart = useCart();
  const tax = cart.subtotal * siteConfig.taxRate;
  const total = cart.subtotal + tax;

  return (
    <>
      {cart.isCartOpen && (
        <>
          <button aria-label="Close cart overlay" className="fixed inset-0 z-40 bg-black/35" onClick={() => cart.setCartOpen(false)} />
          <aside className="fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col bg-[var(--card)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] p-5">
              <div>
                <p className="text-sm font-semibold text-[var(--primary)]">Your order</p>
                <h2 className="text-2xl font-black">Cart summary</h2>
              </div>
              <button className="rounded-full border border-[var(--border)] p-2" onClick={() => cart.setCartOpen(false)} aria-label="Close cart">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-5">
              {cart.items.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[var(--border)] p-8 text-center">
                  <ShoppingBag className="mx-auto mb-3 h-9 w-9 text-[var(--primary)]" />
                  <p className="font-bold">Your cart is waiting for good food.</p>
                  <a className="mt-4 inline-flex rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white" href="/menu">
                    Browse menu
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={item.cartId} className="food-card rounded-lg p-3">
                      <div className="flex gap-3">
                        <Image src={item.image} alt="" width={80} height={80} className="h-20 w-20 rounded-md object-cover" />
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-3">
                            <h3 className="font-bold">{item.name}</h3>
                            <p className="font-bold">{money(item.price * item.quantity)}</p>
                          </div>
                          <p className="mt-1 text-xs text-[var(--muted)]">
                            {[item.customization.size, item.customization.spice, ...(item.customization.extras || [])].filter(Boolean).join(" / ") || "Regular"}
                          </p>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-[var(--border)]">
                              <button className="px-3 py-1" onClick={() => cart.updateQuantity(item.cartId, item.quantity - 1)} aria-label="Decrease quantity">
                                -
                              </button>
                              <span className="min-w-8 text-center text-sm font-bold">{item.quantity}</span>
                              <button className="px-3 py-1" onClick={() => cart.updateQuantity(item.cartId, item.quantity + 1)} aria-label="Increase quantity">
                                +
                              </button>
                            </div>
                            <button className="text-sm font-bold text-[var(--primary)]" onClick={() => cart.removeItem(item.cartId)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="border-t border-[var(--border)] p-5">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
                <div className="flex justify-between"><span>Estimated tax</span><strong>{money(tax)}</strong></div>
                <div className="flex justify-between text-lg"><span>Total</span><strong>{money(total)}</strong></div>
              </div>
              <a className="mt-4 flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-5 py-3 font-black text-white" href="/checkout">
                Checkout
              </a>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside AppProviders");
  return context;
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useLocation must be used inside AppProviders");
  return context;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside AppProviders");
  return context;
}
