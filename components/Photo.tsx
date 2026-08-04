import Image from "next/image";
import { site } from "@/config/site";

type PhotoKey = keyof typeof site.photos;

/**
 * A real photograph, when one has been supplied.
 *
 * Around 68% of local-service sites run stock photography, and it is the
 * single fastest way to look interchangeable. Six phone photos — the van, the
 * crew, a doorstep, boxes going in, the shredder running, a bale of paper —
 * will do more for this site than any amount of design work.
 *
 * Every slot is optional. When `site.photos.<key>` is empty this renders
 * nothing at all and the surrounding layout closes up, so the page never shows
 * a broken frame or a grey rectangle. See /public/photos/README.txt.
 */
export function Photo({
  name,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: {
  name: PhotoKey;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const src = site.photos[name];
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      // Explicit dimensions plus object-cover keep layout shift at zero, which
      // matters: CLS is a ranking signal and a conversion one.
      width={1200}
      height={900}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}

/** True when a photo has been configured — for laying out around it. */
export function hasPhoto(name: PhotoKey): boolean {
  return Boolean(site.photos[name]);
}

/** True when at least one of the given slots is filled. */
export function hasAnyPhoto(...names: PhotoKey[]): boolean {
  return names.some(hasPhoto);
}
