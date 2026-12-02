import type { Metadata } from "next";
import { AboutOverlay } from "@/components/about/AboutOverlay";
import { AboutView } from "@/components/about/AboutView";
import { OverlayBackButton } from "@/components/project/overlay/OverlayBackButton";
import { about } from "@/content/about";

export const metadata: Metadata = { title: about.title, description: about.lead };

/**
 * The same About page, but intercepted: opened from the home with a client navigation it
 * grows out of the hero; a direct visit or refresh renders /about instead.
 */
export default function InterceptedAboutPage() {
  return (
    <AboutOverlay title={about.title}>
      <AboutView back={<OverlayBackButton />} />
    </AboutOverlay>
  );
}
