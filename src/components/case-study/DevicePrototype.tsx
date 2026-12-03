import type { StaticImageData } from "next/image";
import { PageImage } from "@/components/ui/PageImage";

/**
 * A Figma phone prototype, cropped to the phone. Figma's player keeps a fixed margin around
 * the device (48px at the sides, 60px above and below) inside its own document, so the
 * frame is drawn that much bigger and the box cuts it off.
 *
 * A still image of the phone holds the place while Figma loads: it sits under the frame,
 * with a "Loading prototype" tag, and Figma's page covers both as it paints. On touch
 * screens the image is all there is, since a prototype would get in the way of scrolling.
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
        <PageImage
          src={fallback}
          alt={title}
          fill
          sizes="(min-width: 768px) 440px, 100vw"
          className="object-contain"
        />
        <p className="bg-ink text-meta text-surface rounded-pill absolute bottom-12 left-1/2 -translate-x-1/2 px-3 py-1.5 whitespace-nowrap pointer-coarse:hidden">
          Loading prototype
        </p>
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
