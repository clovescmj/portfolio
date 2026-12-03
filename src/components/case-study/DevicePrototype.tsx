import Image, { type StaticImageData } from "next/image";

/**
 * A Figma phone prototype, cropped to the phone. Figma's player keeps a fixed margin around
 * the device (48px at the sides, 60px above and below) inside its own document, so the
 * frame is drawn that much bigger and the box cuts it off. On touch screens a still image
 * takes its place, where a prototype would get in the way of scrolling the page.
 */
export function DevicePrototype({
  src,
  title,
  fallback,
  caption,
}: {
  src: string;
  title: string;
  fallback: StaticImageData;
  caption: string;
}) {
  return (
    <figure className="flex w-full flex-col gap-3">
      <div className="relative aspect-[312/630] w-full overflow-hidden">
        <p className="text-meta text-ink-muted absolute inset-0 flex items-center justify-center pointer-coarse:hidden">
          Loading prototype
        </p>
        <Image
          src={fallback}
          alt={title}
          fill
          sizes="(min-width: 768px) 440px, 100vw"
          className="hidden object-contain pointer-coarse:block"
        />
        <iframe
          // Chrome on iOS writes its own attribute on iframes before React loads.
          suppressHydrationWarning
          src={src}
          title={title}
          loading="lazy"
          className="absolute top-[-3.75rem] left-[-3rem] h-[calc(100%+7.5rem)] w-[calc(100%+6rem)] border-0 pointer-coarse:hidden"
        />
      </div>
      <figcaption className="text-copy text-ink-muted text-center pointer-coarse:hidden">
        {caption}
      </figcaption>
    </figure>
  );
}
