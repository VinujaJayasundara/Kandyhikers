"use client";

import { useActionState, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { iconKeys, swatches, type Category, type Place } from "@/data/explore";
import { CategoryIcon } from "@/components/CategoryIcon";
import {
  deleteCategory,
  deletePlace,
  moveCategory,
  movePlace,
  saveCategory,
  savePlace,
  type CatalogFormState,
} from "../catalog-actions";

export type Option = { value: string; label: string };

const field =
  "mt-1.5 w-full rounded-2xl border border-field bg-paper px-4 py-2.5 text-base outline-none focus:border-moss focus:ring-2 focus:ring-moss/30 sm:text-sm";
const label = "text-xs font-semibold uppercase tracking-widest text-muted";

function Status({ state }: { state: CatalogFormState }) {
  if (state.ok) return <p role="status" className="text-sm font-semibold text-moss-dark">{state.ok}</p>;
  if (state.error) return <p role="alert" className="text-sm text-red-700">{state.error}</p>;
  return null;
}

/** Small button that runs an action (move / delete) and shows its result. */
export function ActionButton({
  run,
  confirm: question,
  children,
  label: aria,
  danger = false,
}: {
  run: () => Promise<CatalogFormState>;
  confirm?: string;
  children: React.ReactNode;
  label: string;
  danger?: boolean;
}) {
  const [pending, start] = useTransition();
  const [state, setState] = useState<CatalogFormState>({});
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        aria-label={aria}
        title={aria}
        disabled={pending}
        onClick={() => {
          if (question && !window.confirm(question)) return;
          start(async () => setState(await run()));
        }}
        className={`flex h-9 min-w-9 items-center justify-center gap-1 rounded-full px-2 text-sm font-semibold disabled:opacity-50 ${
          danger ? "text-red-700 hover:bg-red-50" : "text-muted hover:bg-paper hover:text-ink"
        }`}
      >
        {children}
      </button>
      {state.error && <span role="alert" className="text-xs text-red-700">{state.error}</span>}
    </span>
  );
}

export function MoveButtons({ kind, id }: { kind: "category" | "place"; id: string }) {
  const move = kind === "category" ? moveCategory : movePlace;
  return (
    <>
      <ActionButton run={() => move(id, -1)} label="Move up">
        <ArrowUp className="h-4 w-4" aria-hidden />
      </ActionButton>
      <ActionButton run={() => move(id, 1)} label="Move down">
        <ArrowDown className="h-4 w-4" aria-hidden />
      </ActionButton>
    </>
  );
}

export function DeleteButton({ kind, id, name }: { kind: "category" | "place"; id: string; name: string }) {
  return (
    <ActionButton
      run={() => (kind === "category" ? deleteCategory(id) : deletePlace(id))}
      confirm={`Delete “${name}”? This can't be undone.`}
      label={`Delete ${name}`}
      danger
    >
      <Trash2 className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">Delete</span>
    </ActionButton>
  );
}

/** Add (no category) or edit a category. */
export function CategoryForm({ category }: { category?: Category }) {
  const [state, action, pending] = useActionState(saveCategory.bind(null, category?.id ?? ""), {} as CatalogFormState);
  const [color, setColor] = useState<string>(category?.color ?? "teal");
  const [icon, setIcon] = useState<string>(category?.icon ?? "compass");
  const p = category?.id ?? "new-cat";
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${p}-name`} className={label}>Name</label>
        <input id={`${p}-name`} name="name" required maxLength={60} defaultValue={category?.name} className={field} />
      </div>
      <div>
        <label htmlFor={`${p}-tagline`} className={label}>Tagline</label>
        <input id={`${p}-tagline`} name="tagline" maxLength={200} defaultValue={category?.tagline} className={field} />
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Colour</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {Object.entries(swatches).map(([key, s]) => (
            <label key={key} className="cursor-pointer" title={s.label}>
              <input type="radio" name="color" value={key} checked={color === key} onChange={() => setColor(key)} className="peer sr-only" />
              <span
                className="block h-9 w-9 rounded-full ring-offset-2 ring-offset-card peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-moss"
                style={{ backgroundColor: s.hex }}
              />
              <span className="sr-only">{s.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="sm:col-span-2">
        <legend className={label}>Icon</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {iconKeys.map((key) => (
            <label key={key} className="cursor-pointer" title={key}>
              <input type="radio" name="icon" value={key} checked={icon === key} onChange={() => setIcon(key)} className="peer sr-only" />
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-moss"
                style={icon === key ? { backgroundColor: swatches[color as keyof typeof swatches]?.hex } : undefined}
              >
                <CategoryIcon icon={key} className="h-5 w-5" />
              </span>
              <span className="sr-only">{key}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor={`${p}-groups`} className={label}>Sub-groups (optional, one per line)</label>
        <textarea
          id={`${p}-groups`}
          name="groups"
          rows={2}
          placeholder={"e.g.\nWater\nAir"}
          defaultValue={category?.groups?.map((g) => g.name).join("\n")}
          className={field}
        />
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button disabled={pending} className="rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss-dark disabled:opacity-60">
          {pending ? "Saving…" : category ? "Save category" : "Add category"}
        </button>
        <Status state={state} />
      </div>
    </form>
  );
}

/** Add (no place) or edit a place. */
export function PlaceForm({
  place,
  categories,
  defaultCategory,
  regions,
  images,
  trips,
}: {
  place?: Place;
  categories: Category[];
  defaultCategory?: string;
  regions: Option[];
  images: Option[];
  trips: Option[];
}) {
  const [state, action, pending] = useActionState(savePlace.bind(null, place?.id ?? ""), {} as CatalogFormState);
  const [category, setCategory] = useState(place?.category ?? defaultCategory ?? categories[0]?.id ?? "");
  const groups = categories.find((c) => c.id === category)?.groups ?? [];
  const p = place?.id ? `p-${place.id}` : `new-place-${defaultCategory ?? ""}`;
  // Keep a custom image that isn't in the list selectable.
  const imageOptions = place?.image && !images.some((i) => i.value === place.image) ? [{ value: place.image, label: place.image }, ...images] : images;
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor={`${p}-name`} className={label}>Name</label>
        <input id={`${p}-name`} name="name" required maxLength={80} defaultValue={place?.name} className={field} />
      </div>
      <div>
        <label htmlFor={`${p}-cat`} className={label}>Category</label>
        <select id={`${p}-cat`} name="category" value={category} onChange={(e) => setCategory(e.target.value)} className={field}>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      {groups.length > 0 && (
        <div>
          <label htmlFor={`${p}-group`} className={label}>Sub-group</label>
          <select id={`${p}-group`} name="group" defaultValue={place?.group ?? ""} className={field}>
            <option value="">None</option>
            {groups.map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label htmlFor={`${p}-region`} className={label}>Region</label>
        <select id={`${p}-region`} name="region" defaultValue={place?.region ?? ""} className={field}>
          <option value="">From the trip page / none</option>
          {regions.map((r) => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${p}-duration`} className={label}>Duration</label>
        <input
          id={`${p}-duration`}
          name="duration"
          maxLength={40}
          placeholder="Half day, Full day, 2–3 days…"
          defaultValue={place?.duration}
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${p}-blurb`} className={label}>Short description</label>
        <textarea id={`${p}-blurb`} name="blurb" required rows={2} maxLength={400} defaultValue={place?.blurb} className={field} />
      </div>
      <div>
        <label htmlFor={`${p}-image`} className={label}>Photo</label>
        <select id={`${p}-image`} name="image" defaultValue={place?.image ?? ""} className={field}>
          <option value="">From the trip page / coloured placeholder</option>
          {imageOptions.map((i) => (
            <option key={i.value} value={i.value}>{i.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${p}-trip`} className={label}>Opens trip page</label>
        <select id={`${p}-trip`} name="trip" defaultValue={place?.trip ?? ""} className={field}>
          <option value="">None (quote request only)</option>
          {trips.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>
      <fieldset className="grid gap-4 rounded-2xl border border-line p-4 sm:col-span-2 sm:grid-cols-2">
        <legend className={`${label} px-1`}>Detail page (leave the overview empty for no page)</legend>
        <div className="sm:col-span-2">
          <label htmlFor={`${p}-overview`} className={label}>Overview</label>
          <textarea id={`${p}-overview`} name="overview" rows={4} maxLength={1500} defaultValue={place?.details?.overview} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-highlights`} className={label}>Highlights (one per line)</label>
          <textarea id={`${p}-highlights`} name="highlights" rows={4} defaultValue={place?.details?.highlights.join("\n")} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-tips`} className={label}>Good to know (one per line)</label>
          <textarea id={`${p}-tips`} name="tips" rows={4} defaultValue={place?.details?.tips?.join("\n")} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-best`} className={label}>Best time</label>
          <input id={`${p}-best`} name="bestTime" maxLength={160} defaultValue={place?.details?.bestTime} className={field} />
        </div>
        <div>
          <label htmlFor={`${p}-kandy`} className={label}>From Kandy</label>
          <input id={`${p}-kandy`} name="fromKandy" maxLength={120} placeholder="About 2 hours by road" defaultValue={place?.details?.fromKandy} className={field} />
        </div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button disabled={pending} className="rounded-full bg-moss px-5 py-2.5 text-sm font-semibold text-white hover:bg-moss-dark disabled:opacity-60">
          {pending ? "Saving…" : place ? "Save place" : "Add place"}
        </button>
        <Status state={state} />
      </div>
    </form>
  );
}
