import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { useFavorites } from "@/lib/favorites";

export function FavoriteButton({
  propertyId,
  propertyName,
  className,
}: {
  propertyId: string;
  propertyName: string;
  className?: string;
}) {
  const { isFavorite, toggle } = useFavorites();
  const active = isFavorite(propertyId);

  return (
    <button
      type="button"
      onClick={() => toggle(propertyId)}
      aria-pressed={active}
      aria-label={active ? `Remove ${propertyName} from saved homes` : `Save ${propertyName}`}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-300",
        active
          ? "border-champagne bg-champagne text-navy"
          : "border-white/45 bg-navy/25 text-white hover:border-white hover:bg-navy/40",
        className
      )}
    >
      <Heart className={cn("h-4 w-4", active && "fill-current")} aria-hidden="true" />
    </button>
  );
}
