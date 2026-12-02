import { site } from "@/content/site";
import { Container } from "./Container";
import { ProfileLinks } from "./ProfileLinks";

/**
 * The last line of the home, the cases and About: the credit and, down the right edge,
 * "About me" and the hero's links. About leaves them out (`links={false}`), having its own
 * just above. It owns the room above it (`--spacing-page-bottom`).
 */
export function Footer({ links = true }: { links?: boolean }) {
  return (
    <footer className="pt-page-bottom pb-8">
      <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-meta text-ink-muted">{site.footer}</p>
        {links && (
          <nav aria-label="Footer links" className="ml-auto">
            <ProfileLinks size="sm" />
          </nav>
        )}
      </Container>
    </footer>
  );
}
