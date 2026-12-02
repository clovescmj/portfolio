import { site } from "@/content/site";
import { EmailLink } from "./EmailLink";
import { UnderlineLink } from "./UnderlineLink";

/** One of `site.links`, as its kind asks: new tab, download, or the e-mail address. */
export function SiteLink({
  link,
  size,
}: {
  link: (typeof site.links)[number];
  size?: "meta" | "body";
}) {
  if (link.kind === "email") return <EmailLink label={link.label} size={size} />;
  return (
    <UnderlineLink
      href={link.href}
      size={size}
      {...(link.kind === "external"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : { download: true })}
    >
      {link.label}
    </UnderlineLink>
  );
}
