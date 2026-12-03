import { site } from "@/content/site";
import { EmailLink } from "./EmailLink";
import { UnderlineLink } from "./UnderlineLink";

/** One of `site.links`, as its kind asks: new tab, download, or the e-mail address. */
export function SiteLink({ link }: { link: (typeof site.links)[number] }) {
  if (link.kind === "email") return <EmailLink label={link.label} />;
  return (
    <UnderlineLink
      href={link.href}
      {...(link.kind === "external"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : { download: true })}
    >
      {link.label}
    </UnderlineLink>
  );
}
