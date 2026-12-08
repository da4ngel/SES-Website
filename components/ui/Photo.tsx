import { cn } from "@/lib/cn";
import { photos, type PhotoName } from "@/content/photos";

type Props = {
  name: PhotoName;
  className?: string;
  /** Above-the-fold photos load eagerly with high priority (LCP); the rest lazy-load. */
  priority?: boolean;
  /** CSS `sizes` hint for the srcset. Default: full container width, capped. */
  sizes?: string;
};

/**
 * Responsive photo from /public/images/photos (800w + 1600w WebP, see content/photos.ts).
 * Static export has no image optimizer, so the srcset is written by hand.
 * width/height reserve the space, so nothing shifts while it loads.
 */
export function Photo({ name, className, priority = false, sizes = "(min-width: 1100px) 1040px, 94vw" }: Props) {
  const p = photos[name];
  return (
    // Plain <img> on purpose: static export has no optimizer, and next/image with
    // unoptimized can't emit this hand-made srcset.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/images/photos/${name}-1600.webp`}
      srcSet={`/images/photos/${name}-800.webp 800w, /images/photos/${name}-1600.webp 1600w`}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("block h-auto w-full rounded-panel bg-surface-2 object-cover ring-1 ring-inset ring-hairline", className)}
    />
  );
}
