import Image, { type ImageProps } from "next/image";

/**
 * Every picture on the site loads with its page, not as it is scrolled to, so none is ever
 * missing when it comes into view. Low priority keeps them behind what is seen first; an
 * image marked `priority` goes ahead of the rest, as Next.js has it.
 */
export function PageImage({ alt, ...props }: ImageProps) {
  if (props.priority) return <Image alt={alt} {...props} />;
  return <Image alt={alt} loading="eager" fetchPriority="low" {...props} />;
}
