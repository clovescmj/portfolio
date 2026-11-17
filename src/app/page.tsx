import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Navbar } from "@/components/nav/Navbar";

export default function HomePage() {
  return (
    <>
      {/* Site chrome sits outside <main> so it is the page's banner landmark. */}
      <Navbar />
      {/* overflow-x-clip: project covers bleed past the card edge by design.
          pt-nav keeps the navbar's height free above the page (the navbar itself is fixed
          and only appears once the hero has scrolled away). */}
      <main id="main" className="bg-page-fade pt-nav overflow-x-clip">
        <div className="gap-section pt-page-top flex flex-col">
          <Hero />
          <SelectedWork />
        </div>
      </main>
    </>
  );
}
