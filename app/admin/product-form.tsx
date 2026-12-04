"use client";

import { useActionState, useState } from "react";
import { ProductArt } from "@/components/product-art";
import { CATEGORIES, PALETTE } from "@/lib/data";
import { saveProduct } from "./actions";

type Initial = {
  id?: number;
  name: string;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  description: string;
  label: string;
  category: string;
  art: string;
  colors: string[];
  sizes: string[];
  details: string[];
  schoolId: number;
  active: boolean;
  featured: boolean;
  isNew: boolean;
};

const ARTS = ["hoodie", "tee", "cap", "bucket", "jacket", "tote"];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];

export function ProductForm({ initial, schools }: { initial: Initial; schools: { id: number; name: string; secondaryColor: string }[] }) {
  const [state, action, pending] = useActionState(saveProduct, null);
  const [art, setArt] = useState(initial.art);
  const [label, setLabel] = useState(initial.label);
  const [colors, setColors] = useState(initial.colors);
  const [schoolId, setSchoolId] = useState(initial.schoolId);
  const accent = schools.find((s) => s.id === schoolId)?.secondaryColor ?? "mustard";

  return (
    <form action={action} className="grid-cols-1 grid gap-8 xl:grid-cols-[1fr_20rem]">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}
      <div className="space-y-5 rounded-3xl border border-line bg-white/50 p-6">
        <div className="grid-cols-1 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Name</label>
            <input id="name" name="name" defaultValue={initial.name} required className="field" />
          </div>
          <div>
            <label className="label" htmlFor="schoolId">School</label>
            <select id="schoolId" name="schoolId" value={schoolId} onChange={(e) => setSchoolId(Number(e.target.value))} className="field">
              {schools.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="category">Category</label>
            <select id="category" name="category" defaultValue={initial.category} className="field">
              {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="price">Price (₦)</label>
            <input id="price" name="price" type="number" min={100} defaultValue={initial.price} required className="field" />
          </div>
          <div>
            <label className="label" htmlFor="compareAtPrice">Compare-at price (₦, optional)</label>
            <input id="compareAtPrice" name="compareAtPrice" type="number" min={0} defaultValue={initial.compareAtPrice ?? ""} className="field" />
          </div>
          <div>
            <label className="label" htmlFor="stock">Stock</label>
            <input id="stock" name="stock" type="number" min={0} defaultValue={initial.stock} required className="field" />
          </div>
          <div>
            <label className="label" htmlFor="label">Print text</label>
            <input id="label" name="label" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={24} required className="field uppercase" />
          </div>
        </div>
        <fieldset>
          <legend className="label">Garment</legend>
          <div className="flex flex-wrap gap-2">
            {ARTS.map((a) => (
              <label key={a} className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm capitalize ${art === a ? "border-ink bg-ink text-paper" : "border-line"}`}>
                <input type="radio" name="art" value={a} checked={art === a} onChange={() => setArt(a)} className="sr-only" />
                {a}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label">Colourways (first is the default)</legend>
          <div className="flex flex-wrap gap-2">
            {Object.entries(PALETTE).map(([key, c]) => {
              const on = colors.includes(key);
              return (
                <label key={key} className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm ${on ? "border-ink" : "border-line opacity-70"}`}>
                  <input
                    type="checkbox"
                    name="colors"
                    value={key}
                    checked={on}
                    onChange={() => setColors((cs) => (on ? cs.filter((x) => x !== key) : [...cs, key]))}
                    className="sr-only"
                  />
                  <span className="size-4 rounded-full ring-1 ring-line" style={{ background: c.hex }} />
                  {c.name}
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset>
          <legend className="label">Sizes</legend>
          <div className="flex flex-wrap gap-3">
            {SIZES.map((s) => (
              <label key={s} className="flex items-center gap-1.5 text-sm">
                <input type="checkbox" name="sizes" value={s} defaultChecked={initial.sizes.includes(s)} className="accent-[var(--color-oxblood)]" /> {s}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea id="description" name="description" defaultValue={initial.description} rows={3} className="field" />
        </div>
        <div>
          <label className="label" htmlFor="details">Details (one per line)</label>
          <textarea id="details" name="details" defaultValue={initial.details.join("\n")} rows={4} className="field" />
        </div>
        <div className="flex flex-wrap gap-5 text-sm">
          {([["active", "Live on store"], ["featured", "Featured"], ["isNew", "Mark as new"]] as const).map(([n, l]) => (
            <label key={n} className="flex items-center gap-2">
              <input type="checkbox" name={n} defaultChecked={initial[n]} className="accent-[var(--color-oxblood)]" /> {l}
            </label>
          ))}
        </div>
        {state?.error && <p className="text-sm text-crimson" role="alert">{state.error}</p>}
        <button disabled={pending} className="btn btn-primary">{pending ? "Saving…" : "Save product"}</button>
      </div>
      <aside className="xl:sticky xl:top-10 xl:self-start">
        <p className="label">Live preview</p>
        <div className="rounded-3xl bg-paper-2 p-4">
          <ProductArt art={art} color={colors[0] ?? "charcoal"} accent={accent} label={label.toUpperCase() || "UMA"} className="w-full" />
        </div>
      </aside>
    </form>
  );
}
