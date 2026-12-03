import { PillLink } from "@/components/ui/PillLink";
import { SiteLink } from "@/components/ui/SiteLink";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * "About me" button plus the profile links (in the order of `site.links`). The hero and the
 * footer both render this, so a change here (spacing included) changes both.
 */
export function ProfileLinks({
  about = true,
  size,
  className,
}: {
  /** Whether the "About me" button comes before the links. */
  about?: boolean;
  /** The button's size (see `PillLink`). */
  size?: "md" | "sm";
  /** Where it is used, to lay the row out. */
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-6", className)}>
      {/* `scroll={false}` keeps the home where it is while About opens over it. */}
      {about && (
        <PillLink href="/about" scroll={false} size={size}>
          {site.about}
        </PillLink>
      )}
      {/* The links take the button's font size (on phones the small button is the regular one). */}
      <div
        className={cn(
          "flex items-center gap-4",
          size === "sm"
            ? "max-md:[&>a]:text-(length:--text-button)"
            : "[&>a]:text-(length:--text-button)",
        )}
      >
        {site.links.map((link) => (
          <SiteLink key={link.label} link={link} />
        ))}
      </div>
    </div>
  );
}
