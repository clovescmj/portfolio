import type { StaticImageData } from "next/image";
import contractTemplatesCover from "@/assets/images/cover-contract-templates.webp";

export type Stat = { value: string; label: string; note?: string };
export type Finding = { title: string; body: string };

/** "Context" section of a case study. */
export type ContextContent = {
  title: string;
  subtitle: string;
  usageData: { title: string; paragraphs: readonly string[] };
  /** Rendered as a 2-column grid, in reading order. */
  stats: readonly Stat[];
  userResearch: { title: string; body: string };
  findings: readonly Finding[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  company: string;
  disciplines: readonly string[];
  cover: StaticImageData;
  coverAlt: string;
  context: ContextContent;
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
    context: {
      title: "Context",
      subtitle: "Understanding",
      usageData: {
        title: "Usage Data",
        paragraphs: [
          "The numbers showed us that the mobile web experience was not optimized for the user context; users spent less time navigating the site and left sooner compared to desktop.",
          "However, the majority of the traffic still came from the mobile site.",
        ],
      },
      stats: [
        { value: "82%", label: "Bounce rate", note: "66% on Desktop" },
        { value: "10s", label: "Load time", note: "2s on Desktop" },
        { value: "1.4", label: "Avg. pageviews", note: "2.2 on Desktop" },
        { value: "84%", label: "Total visits" },
      ],
      userResearch: {
        title: "User Research",
        body: "Previous research showed that users felt frustrated when using the mobile site. They said they preferred the desktop site and only accessed the mobile site when necessary and when they were not at home.",
      },
      findings: [
        {
          title: "Convenience",
          body: "Users complained about needing to select the city and fill in filters each time they accessed the website on mobile.",
        },
        {
          title: "Personalization",
          body: "They wanted to receive notifications about new properties, changes in property prices, and other updates.",
        },
        {
          title: "Performance",
          body: "Users said they usually leave the mobile site if the loading time is below expectations, particularly when loading photos.",
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
