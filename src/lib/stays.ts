// Build-time only: imported by getStaticProps in pages/index.tsx. It reads the private hotel list,
// so never import it from a component (that would ship hotel names to the browser).
import { roomCategories, type RoomCategory } from "@/content/site";
import { stayMarkup, stays } from "@/content/stays-data";

/** A room type with our price range for it. min and max are null when no hotel has published a rate yet. */
export type RoomRange = RoomCategory & { min: number | null; max: number | null };

/** Our price: the published rate plus our margin, rounded up to end in 49 or 99. */
export function ourPrice(published: number): number {
  return Math.ceil((published * (1 + stayMarkup) + 1) / 50) * 50 - 1;
}

/** Each room type with the lowest and highest of our prices across the hotels we book. */
export function roomRanges(): RoomRange[] {
  const rooms = stays.flatMap((s) => s.rooms);
  return roomCategories.map((c) => {
    const prices = rooms.filter((r) => r.category === c.id).map((r) => ourPrice(r.published));
    return { ...c, min: prices.length ? Math.min(...prices) : null, max: prices.length ? Math.max(...prices) : null };
  });
}
