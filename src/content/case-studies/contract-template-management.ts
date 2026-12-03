import attachmentsDetails from "@/assets/images/contract-templates/screens/attachments-details.webp";
import attachmentsList from "@/assets/images/contract-templates/screens/attachments-list.webp";
import attachmentsNew from "@/assets/images/contract-templates/screens/attachments-new.webp";
import contractsDetails from "@/assets/images/contract-templates/screens/contracts-details.webp";
import contractsList from "@/assets/images/contract-templates/screens/contracts-list.webp";
import contractsNew from "@/assets/images/contract-templates/screens/contracts-new.webp";
import creationProcess from "@/assets/images/contract-templates/creation-process.png";
import processOld from "@/assets/images/contract-templates/process-old.webp";

/** The body of the contract template management case study, in reading order. */
export const contractTemplateManagement = {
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
    title: "Legal’s lack of control was a compliance risk",
    text: "In 2026, QuintoAndar was preparing for its IPO and needed to eliminate compliance risks built up over the years. My team, FR Transact, handled rentals from offer to contract signing, and one of the risks we owned was how contract templates were managed.",
    image: processOld,
    alt: "The old contract and attachment version creation process, from a Google Docs edit through hand-coded HTML to rollout",
    /** What the diagram shows, one entry per column and under the same names. */
    processes: [
      {
        title: "New contract version",
        body: "Legal updated the content and opened a ticket. Engineering coded, tested and rolled it out, in 4 to 6 weeks.",
      },
      {
        title: "Attachment creation",
        body: "Legal wrote the document in Google Docs. Operations analysts filled a spreadsheet, copied the text into a legacy tool and replaced the variables by hand.",
      },
    ],
    painPoints: {
      title: "Pain Points",
      topics: [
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
      title: "Analysts needed to edit attachments",
      lead: "In interviews, analysts said they needed to edit attachments, because every negotiation has details a standard template can’t cover.",
      paragraphs: [
        "That freedom was exactly what created the risk. Work done by hand across parallel tools could put errors into the contract, and Legal feared an edit could expose the company.",
        "So the design lets them edit the variables, never the legal text. The few cases a template can’t cover will get their own open field, which is easier to control.",
      ],
    },
  },
  solution: {
    eyebrow: "Solution",
    title: "One place for Legal to manage every template",
    text: "I designed the full journey, from Legal registering a template to Operations using it in a real contract, and aligned new structure and components with the MagicLink design team before building.",
    screens: [
      {
        image: contractsList,
        caption: "Every contract version and its status",
        title: "Contract Template Management",
        alt: "Contract Template Management, versions list screen",
      },
      {
        image: contractsNew,
        caption: "Starting a new contract version",
        title: "Contract Template Management",
        alt: "Creating a new contract template version",
      },
      {
        image: contractsDetails,
        caption: "Checking a version’s approval",
        title: "Contract Template Management",
        alt: "Contract template version details and approval status",
      },
      {
        image: attachmentsList,
        caption: "Every attachment template and its status",
        title: "Attachment Template Management",
        alt: "Attachment template management, versions list screen",
      },
      {
        image: attachmentsNew,
        caption: "Starting a new attachment version",
        title: "Attachment Template Management",
        alt: "Creating a new attachment template version",
      },
      {
        image: attachmentsDetails,
        caption: "Reviewing an approved attachment",
        title: "Attachment Template Management",
        alt: "Attachment template version details and approval status",
      },
    ],
  },
  newProcess: {
    eyebrow: "New process",
    title: "Legal publishes templates without code",
    text: "Legal keeps its own way of writing and reviewing a template, then uploads it. In this first version, engineering still checks variables, structure and conditions. The goal is for Legal to do it all on its own.",
    image: creationProcess,
    alt: "The new contract and attachment version creation process, from template upload through review to publication",
  },
  attachments: {
    eyebrow: "For Operations",
    title: "Analysts only fill in the variables",
    text: "On the contract page, the analyst picks an approved template, fills in the variables, previews the final document and adds it to the contract. The legal text stays locked. Try it here.",
    ai: {
      title: "AI saved building each drawer by hand",
      body: "With about 15 attachment templates to cover, I used an internal AI design tool, built by the platform team, that turns each legal spec into a Figma screen using the design system. I took the property improvements one further, into working HTML, so the backend team could start building against it.",
    },
    prototype: {
      src: "/files/add-attachment.html",
      title: "Property improvements attachment drawer prototype",
    },
  },
  impact: {
    title: "Impact",
    results: [
      {
        title: "No more hand-coded HTML",
        body: "Legal uploads the document, with no code to write.",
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
  files: {
    title: "Files and Prototypes",
    links: [
      {
        label: "Contract Template Management",
        href: "https://www.figma.com/design/Y3nWK2wDPb1qB9qY4bs1gg/Contract-Template-Management?node-id=0-1&p=f&t=6vIFpxiyDKUWXCJu-0",
      },
      { label: "Add Attachment Prototype", href: "/files/add-attachment.html" },
    ],
  },
};

export type CaseStudyBody = typeof contractTemplateManagement;
