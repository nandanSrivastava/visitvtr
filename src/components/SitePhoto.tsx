import type { Photo } from "@/content/site";

type Props = {
  photo: Photo;
  /** The `sizes` attribute: how wide the photo shows at each viewport. */
  sizes: string;
  className?: string;
  /** Only the first photo on screen should load eagerly. */
  priority?: boolean;
};

/** A responsive photo: the browser picks the smallest file that is sharp enough. */
export function SitePhoto({ photo, sizes, className, priority = false }: Props) {
  const largest = photo.widths[photo.widths.length - 1] ?? photo.width;
  return (
    // Static export has no image server, so files are pre-sized WebP in /public/photos.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={`${photo.src}-${largest}.webp`}
      srcSet={photo.widths.map((w) => `${photo.src}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
    />
  );
}
