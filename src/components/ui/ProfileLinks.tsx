import { PillLink } from "@/components/ui/PillLink";
import { UnderlineLink } from "@/components/ui/UnderlineLink";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * "About me" button plus the profile links (LinkedIn, Resumé, Contact). The hero and the
 * navbar both render this, so a change here (spacing included) changes both. The only
 * thing a place can set is `linksClassName`, the display of the text links (default
 * `flex`; the navbar hides them on narrow screens with `hidden lg:flex`).
 */
export function ProfileLinks({ linksClassName }: { linksClassName?: string }) {
  return (
    <div className="flex items-center gap-6">
      <PillLink href={site.about.href}>{site.about.label}</PillLink>
      <div className={cn("items-center gap-4", linksClassName ?? "flex")}>
        {site.links.map(({ label, href }) => (
          <UnderlineLink key={label} href={href}>
            {label}
          </UnderlineLink>
        ))}
      </div>
    </div>
  );
}
