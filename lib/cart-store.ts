"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  key: string;
  productId: number;
  slug: string;
  name: string;
  schoolName: string;
  schoolShort: string;
  accent: string;
  art: string;
  label: string;
  color: string;
  size: string;
  price: number;
  quantity: number;
};

type State = { items: CartItem[]; open: boolean };

const STORAGE_KEY = "uma-cart-v1";
const MAX_QTY = 10;
const EMPTY: State = { items: [], open: false };

let state: State = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function load() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { items: JSON.parse(raw) as CartItem[], open: false };
  } catch {
    /* ignore corrupt storage */
  }
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    try {
      state = { ...state, items: e.newValue ? (JSON.parse(e.newValue) as CartItem[]) : [] };
      emit();
    } catch {}
  });
}

function emit() {
  for (const l of listeners) l();
}

function set(next: Partial<State>) {
  state = { ...state, ...next };
  if (next.items) localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  emit();
}

export const cart = {
  add(item: Omit<CartItem, "key" | "quantity">, quantity = 1) {
    load();
    const key = `${item.productId}|${item.color}|${item.size}`;
    const existing = state.items.find((i) => i.key === key);
    const items = existing
      ? state.items.map((i) => (i.key === key ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) } : i))
      : [...state.items, { ...item, key, quantity: Math.min(MAX_QTY, quantity) }];
    set({ items, open: true });
  },
  setQuantity(key: string, quantity: number) {
    const items =
      quantity <= 0
        ? state.items.filter((i) => i.key !== key)
        : state.items.map((i) => (i.key === key ? { ...i, quantity: Math.min(MAX_QTY, quantity) } : i));
    set({ items });
  },
  remove(key: string) {
    set({ items: state.items.filter((i) => i.key !== key) });
  },
  clear() {
    set({ items: [] });
  },
  open() {
    set({ open: true });
  },
  close() {
    set({ open: false });
  },
};

function subscribe(l: () => void) {
  load();
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useCart() {
  const s = useSyncExternalStore(
    subscribe,
    () => {
      load();
      return state;
    },
    () => EMPTY,
  );
  const count = s.items.reduce((n, i) => n + i.quantity, 0);
  const subtotal = s.items.reduce((n, i) => n + i.price * i.quantity, 0);
  return { ...s, count, subtotal };
}
