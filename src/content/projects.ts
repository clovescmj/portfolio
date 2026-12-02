import type { StaticImageData } from "next/image";
import contractTemplatesCover from "@/assets/images/cover-contract-templates.webp";
import loftCover from "@/assets/images/cover-loft-app.webp";
import thirdPartyClaimsCover from "@/assets/images/cover-third-party-claims.webp";
import {
  contractTemplateManagement,
  type CaseStudyBody,
} from "./case-studies/contract-template-management";
import { loftApp, type LoftAppBody } from "./case-studies/loft-app";
import {
  thirdPartyClaims,
  type ThirdPartyClaimsBody,
} from "./case-studies/third-party-claims";

/** What the card and the page hero need. */
export type ProjectSummary = Pick<
  Project,
  "slug" | "title" | "summary" | "company" | "disciplines" | "cover" | "coverAlt"
>;

export type Project = {
  slug: string;
  title: string;
  summary: string;
  company: string;
  disciplines: readonly string[];
  cover: StaticImageData;
  coverAlt: string;
  /** The written case study, shown under the hero, and which layout draws it. */
  body:
    | { layout: "contract-templates"; content: CaseStudyBody }
    | { layout: "loft-app"; content: LoftAppBody }
    | { layout: "third-party-claims"; content: ThirdPartyClaimsBody };
};

export const projects: readonly Project[] = [
  {
    slug: "contract-template-management",
    title: "Contract Template Management",
    summary:
      "At QuintoAndar, I designed a system that gives legal team direct control over contract templates, closing a compliance risk ahead of the company's IPO.",
    company: "QuintoAndar",
    disciplines: ["UI Design", "Systems Thinking", "Product Strategy"],
    cover: contractTemplatesCover,
    coverAlt: "Contract versions table shown on a laptop",
    body: { layout: "contract-templates", content: contractTemplateManagement },
  },
  {
    slug: "loft-app",
    title: "Loft App",
    summary:
      "Loft had no mobile app, only a slow, high-bounce mobile site. As founding product designer, I led the app from MVP to a personalized native experience, raising lead-to-schedule conversion 16% and ranking top 10 in its App Store category.",
    company: "Loft",
    disciplines: ["UI Design", "UX Design", "User Research", "Product Strategy"],
    cover: loftCover,
    coverAlt: "Welcome screen of the Loft app on a phone",
    body: { layout: "loft-app", content: loftApp },
  },
  {
    slug: "third-party-claims",
    title: "Third-party Claims",
    summary:
      "Third parties in a car accident had to call support to file a claim, driving cost and frustration. I designed and validated a digital self-service journey that moved 40% of claims off the phone within a month of launch.",
    company: "Youse Seguros",
    disciplines: ["UI Design", "UX Design", "User Research", "Usability Testing"],
    cover: thirdPartyClaimsCover,
    coverAlt: "Youse's online claim form for third parties on a laptop and a phone",
    body: { layout: "third-party-claims", content: thirdPartyClaims },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
