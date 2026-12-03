import { PillLink } from "@/components/ui/PillLink";
import { SiteLink } from "@/components/ui/SiteLink";
import { site } from "@/content/site";

/**
 * "About me" button plus the profile links (in the order of `site.links`). The hero and the
 * footer both render this, so a change here (spacing included) changes both.
 */
export function ProfileLinks({
  about = true,
  size,
}: {
  /** Whether the "About me" button comes before the links. */
  about?: boolean;
  /** The button's size (see `PillLink`). */
  size?: "md" | "sm";
}) {
  return (
    <div className="flex items-center gap-6">
      {/* `scroll={false}` keeps the home where it is while About opens over it. */}
      {about && (
        <PillLink href="/about" scroll={false} size={size}>
          {site.about}
        </PillLink>
      )}
      <div className="flex items-center gap-4">
        {site.links.map((link) => (
          <SiteLink key={link.label} link={link} />
        ))}
      </div>
    </div>
  );
}
