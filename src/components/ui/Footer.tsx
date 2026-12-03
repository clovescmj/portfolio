import { site } from "@/content/site";
import { Container } from "./Container";
import { ProfileLinks } from "./ProfileLinks";

/**
 * The last line of the home, the cases and About: the credit and, down the right edge,
 * "About me" and the hero's links. On phones the links come first, laid out as in the hero
 * (button left, links to the right edge), with the credit centred under them. About leaves the
 * button out (`about={false}`), and on phones centres the links. It owns the room above it:
 * `--spacing-page-bottom`, and on phones the same as between sections.
 */
export function Footer({ about = true }: { about?: boolean }) {
  return (
    <footer className="pt-between-sections md:pt-page-bottom pb-8">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-meta text-ink-muted max-md:w-full max-md:text-center">
          {site.footer}
        </p>
        <nav
          aria-label="Footer links"
          className="max-md:order-first max-md:w-full md:ml-auto"
        >
          <ProfileLinks
            about={about}
            size="sm"
            className={about ? "max-md:justify-between" : "max-md:justify-center"}
          />
        </nav>
      </Container>
    </footer>
  );
}
