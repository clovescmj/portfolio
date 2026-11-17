import Image from "next/image";
import portrait from "@/assets/images/hero-portrait.webp";
import { Container } from "@/components/ui/Container";
import { ProfileLinks } from "@/components/ui/ProfileLinks";
import { HERO_ID } from "./anchors";
import { site } from "@/content/site";
import { enterDelay } from "@/lib/enter";

const enter = "motion-safe:animate-enter";

export function Hero() {
  return (
    <section id={HERO_ID} aria-labelledby="hero-title">
      <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,40.5rem)_minmax(0,21.375rem)] md:justify-between">
        <div className="flex flex-col gap-6">
          <h1
            id="hero-title"
            className={`text-display text-ink-strong ${enter}`}
            style={enterDelay(0)}
          >
            {site.hero.greeting}
            <br />
            {site.hero.intro}
          </h1>
          <p
            className={`text-lead text-ink-muted text-pretty ${enter}`}
            style={enterDelay(1)}
          >
            {site.description}
          </p>
          <nav aria-label="Profile links" className={enter} style={enterDelay(2)}>
            <ProfileLinks />
          </nav>
        </div>
        <Image
          src={portrait}
          alt={site.hero.portraitAlt}
          priority
          sizes="(min-width: 768px) 342px, 100vw"
          className={`rounded-card aspect-[342/409] w-full object-cover ${enter}`}
          style={enterDelay(1)}
        />
      </Container>
    </section>
  );
}
