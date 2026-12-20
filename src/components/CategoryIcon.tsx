import {
  Bike,
  Binoculars,
  Camera,
  Compass,
  Droplets,
  Flashlight,
  Gem,
  Landmark,
  Leaf,
  Mountain,
  Palette,
  Sprout,
  Tent,
  TreePalm,
  Users,
  Waves,
  Wind,
  type LucideIcon,
} from "lucide-react";
import { colorOf, type CategoryLite, type IconKey } from "@/data/explore";

const icons: Record<IconKey, LucideIcon> = {
  landmark: Landmark,
  leaf: Leaf,
  users: Users,
  waves: Waves,
  mountain: Mountain,
  gem: Gem,
  sprout: Sprout,
  palette: Palette,
  droplets: Droplets,
  flashlight: Flashlight,
  binoculars: Binoculars,
  palm: TreePalm,
  compass: Compass,
  wind: Wind,
  camera: Camera,
  tent: Tent,
  bike: Bike,
};

export function CategoryIcon({ icon, className = "h-4 w-4" }: { icon: IconKey; className?: string }) {
  const Icon = icons[icon] ?? Compass;
  return <Icon className={className} aria-hidden />;
}

/** Coloured category label shown on every card. `soft` = tinted background with coloured text. */
export function CategoryBadge({
  category,
  variant = "solid",
  className = "",
}: {
  category: CategoryLite;
  variant?: "solid" | "soft";
  className?: string;
}) {
  const hex = colorOf(category);
  const style =
    variant === "solid"
      ? { backgroundColor: hex, color: "#fff" }
      : { backgroundColor: `color-mix(in oklab, ${hex} 12%, white)`, color: hex };
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${className}`}
      style={style}
    >
      <CategoryIcon icon={category.icon} className="h-3 w-3 shrink-0" />
      <span className="truncate">{category.name}</span>
    </span>
  );
}
