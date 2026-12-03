import type { Metadata } from "next";
import { AboutOverlay } from "@/components/about/AboutOverlay";
import { AboutView } from "@/components/about/AboutView";
import { OverlayBackButton } from "@/components/project/overlay/OverlayBackButton";
import { about } from "@/content/about";

export const metadata: Metadata = { title: about.title, description: about.lead };

/**
 * The same About page, but intercepted: opened with a client navigation it comes over the
 * page, the home or a case (see `AboutOverlay`); a direct visit or refresh renders /about
 * instead. It has its own slot, `@sheet`, so a case open in `@modal` stays under it.
 */
export default function InterceptedAboutPage() {
  return (
    <AboutOverlay title={about.title}>
      <AboutView back={<OverlayBackButton />} />
    </AboutOverlay>
  );
}
