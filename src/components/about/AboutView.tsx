import type { ReactNode } from "react";
import { Hero } from "@/components/home/Hero";
import { FloatingBack } from "@/components/project/FloatingBack";
import { overlayAnchor } from "@/components/project/overlay/contract";
import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/ui/Footer";
import { AboutContent, AboutIntro } from "./AboutContent";

/**
 * The whole About me page: the home's hero, without its links and with the introduction
 * under its description, and the rest of the About content below. Shown as the standalone
 * route (/about) or inside the overlay that grows out of the home's hero (`AboutOverlay`). The hero sits where it does on the home, so opening
 * the page doesn't move it; `back` goes in the room above it.
 */
export function AboutView({ back }: { back: ReactNode }) {
  return (
    <article className="bg-page-fade pt-page-top relative min-h-dvh overflow-x-clip max-md:in-data-sheet:bg-none max-md:in-data-sheet:pt-0">
      <FloatingBack
        fold={
          <>
            <Container className="absolute inset-x-0 top-3 max-md:in-data-sheet:top-4 max-md:in-data-sheet:z-10 lg:top-12">
              {back}
            </Container>
            <Hero variant="page">
              <AboutIntro />
            </Hero>
          </>
        }
        back={back}
        // As the one above, in each case. The phone's sheet starts 40 down the window.
        top="top-3 max-md:in-data-sheet:top-14 lg:top-12"
      />
      <div {...overlayAnchor("below")} className="mt-between-sections">
        <Container>
          <AboutContent />
        </Container>
        <Footer about={false} />
      </div>
    </article>
  );
}
