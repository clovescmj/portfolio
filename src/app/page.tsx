import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Footer } from "@/components/ui/Footer";

export default function HomePage() {
  return (
    <>
      {/* overflow-x-clip: project covers bleed past the card edge by design. */}
      <main id="main" className="bg-page-fade overflow-x-clip">
        <div className="gap-section pt-page-top flex flex-col">
          <Hero />
          <SelectedWork />
        </div>
      </main>
      <Footer />
    </>
  );
}
