import attachmentsDetails from "@/assets/images/contract-templates/screens/attachments-details.webp";
import attachmentsList from "@/assets/images/contract-templates/screens/attachments-list.webp";
import attachmentsNew from "@/assets/images/contract-templates/screens/attachments-new.webp";
import contractsDetails from "@/assets/images/contract-templates/screens/contracts-details.webp";
import contractsList from "@/assets/images/contract-templates/screens/contracts-list.webp";
import contractsNew from "@/assets/images/contract-templates/screens/contracts-new.webp";
import creationProcess from "@/assets/images/contract-templates/creation-process.png";
import { contractTemplateManagement as published } from "./contract-template-management";

/**
 * The contract case told as a story (the layout on trial at /lab/contrato), in reading
 * order. What it shares with the published case comes from there.
 */
export const contractStory = {
  overview: {
    label: "Overview",
    facts: [
      ["My role", "Staff Product Designer"],
      ["What I did", "Research, design, prototypes and handoff"],
      ["Team", "FR Transact, with Legal, Operations and Engineering"],
      ["Date", "2026"],
    ] as const,
  },
  before: {
    title: "Before this project",
    stats: [
      {
        value: "4–6 weeks",
        label: "To publish a template change",
        caption: "Every change waited on engineering",
      },
      {
        value: "8%",
        label: "Of all contracts",
        caption: "Had attachment text edited by hand",
      },
    ],
  },
  problem: {
    eyebrow: "The problem",
    title: "Analysts could edit what Legal couldn’t",
    text: published.contextSubtitle,
    image: published.understanding.process.image,
    alt: published.understanding.process.alt,
    /** What the diagram shows, one entry per column and under the same names. */
    processes: [
      {
        title: "New contract version",
        body: "Legal updated the content and opened a ticket. Engineering coded, tested and rolled it out, in 4 to 6 weeks.",
      },
      {
        title: "Attachment creation",
        body: "Legal wrote the document in Google Docs. Analysts filled a spreadsheet, copied the text into a legacy tool and replaced the variables by hand.",
      },
    ],
    painPoints: {
      title: "Pain Points",
      topics: [
        {
          title: "Legal depends on engineering",
          body: "Legal owns the content, but every change needs an engineer to rewrite the HTML.",
        },
        {
          title: "Open editing",
          body: "Analysts could rewrite attachment clauses, with no permissions.",
        },
        {
          title: "No audit trail",
          body: "No record of who changed what, a serious gap ahead of an IPO.",
        },
      ],
    },
    interviews: {
      eyebrow: "From the interviews",
      title: "Operations needed to edit attachments",
      lead: "In interviews, analysts said they needed to edit attachments, because every negotiation has details a standard template can’t cover.",
      paragraphs: [
        "That freedom was exactly what created the risk. Work done by hand across parallel tools could put errors into the contract, and Legal feared an edit could expose the company.",
        "So the design lets them edit the variables, never the legal text.",
      ],
    },
  },
  solution: {
    eyebrow: published.solution.title,
    title: "One place for Legal to manage every template",
    screens: [
      [contractsList, "Every contract version and its status"],
      [contractsNew, "Starting a new contract version"],
      [contractsDetails, "Checking a version’s approval"],
      [attachmentsList, "Every attachment template and its status"],
      [attachmentsNew, "Starting a new attachment version"],
      [attachmentsDetails, "Reviewing an approved attachment"],
    ].map(([image, caption], index) => ({
      image: image as typeof contractsList,
      caption: caption as string,
      // Same screens, in the same order, as the published case.
      title: published.solution.screens[index]!.title,
      alt: published.solution.screens[index]!.alt,
    })),
  },
  newProcess: {
    eyebrow: published.solution.newProcess.title,
    title: "Legal uploads, engineering validates",
    text: "Legal keeps its own way of writing and reviewing a template, then uploads it. In this first version, engineering still checks variables, structure and conditions.",
    image: creationProcess,
    alt: published.solution.newProcess.alt,
  },
  attachments: {
    eyebrow: "For Operations",
    title: "Analysts only fill in the variables",
    text: "On the contract page, the analyst picks an approved template and fills in only what is enabled for editing. The legal text stays locked, which removes the compliance risk of rewriting it by hand. Try it here.",
    ai: {
      title: "AI saved building each screen by hand",
      body: "With about 15 attachment templates to cover, I used an internal AI design tool to turn legal specs into screens, then took this one to working HTML so the backend team could start building against it.",
    },
    prototype: published.solution.prototype,
  },
  impact: {
    title: published.impact.title,
    results: [
      {
        title: "No more hand-coded HTML",
        body: "Legal uploads the document and engineering only validates it.",
      },
      {
        title: "Attachments are locked down",
        body: "Analysts can no longer rewrite the legal text.",
      },
      {
        title: "Ready for in-product signing",
        body: "Templates are now structured data.",
      },
    ],
  },
  files: published.files,
};

export type ContractStory = typeof contractStory;
