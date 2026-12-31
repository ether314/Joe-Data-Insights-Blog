interface PostImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  /** Fills a `.post-art` frame and stays whole: heroes carry their own lettering. */
  fill?: boolean;
  sizes?: string;
}

/** PNG/JPG heroes have small WebP copies, made by scripts/make-image-variants.mjs. */
const HERO = /^\/images\/((?:thumbs\/)?[^/]+)\.(?:png|jpe?g)$/i;
const WIDTHS = [480, 720, 960, 1200, 1536];

/** The small JPEG copy used for link previews (same script). */
export function shareImagePath(src: string): string {
  const name = HERO.exec(src)?.[1];
  return name ? `/images/variants/${name}-share.jpg` : src;
}

export function PostImage({
  src,
  alt,
  width = 1200,
  height = 675,
  className = "h-auto w-full",
  priority,
  fill,
  sizes = "100vw",
}: PostImageProps) {
  const name = HERO.exec(src)?.[1];
  const copy = (w: number) => `/images/variants/${name}-${w}.webp`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={name ? copy(960) : src}
      srcSet={name ? WIDTHS.map((w) => `${copy(w)} ${w}w`).join(", ") : undefined}
      sizes={name ? sizes : undefined}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={fill ? `absolute inset-0 h-full w-full object-contain ${className}` : className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
