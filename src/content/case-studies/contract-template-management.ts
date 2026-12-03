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
    text: "In 2026, QuintoAndar was preparing for its IPO and needed to eliminate compliance risks built up over the years. This project was one of eight initiatives to do that. My team, FR Transact, handled rentals from offer to contract signing.",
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
      title: "Analysts needed to edit attachments",
      lead: "I interviewed five Operations analysts and three people from Legal. The analysts said they needed to edit attachments, because every negotiation has details a standard template can’t cover.",
      paragraphs: [
        "That freedom was exactly what created the risk. Work done by hand across parallel tools could put errors into the contract, and Legal feared an edit could expose the company.",
        "So the design lets them edit the variables, never the standard legal text. The few cases a template can’t cover will get their own open field, which is easier to control.",
      ],
    },
  },
  solution: {
    eyebrow: "Solution",
    title: "One place for Legal to manage every template",
    text: "Legal creates new contract and attachment versions, follows each approval and sees which one is active. I owned the design, from structure to interface. Since the tool is part of MagicLink, the company’s internal tools platform, I aligned it with their design team.",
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
    title: "Legal now owns the process",
    text: "Legal keeps its own way of writing and reviewing a template, then adds its Google Sheets link. A backend service reads the document and turns it into HTML. For now, engineering only checks that the tool is working. That step is temporary, and then Legal does it all on its own.",
    image: creationProcess,
    alt: "The new contract and attachment version creation process, from template upload through review to publication",
  },
  attachments: {
    eyebrow: "For Operations",
    title: "Analysts only fill in the variables",
    text: "On the contract page, the analyst picks an approved template, fills in the variables, previews the final document and adds it to the contract. The standard legal text stays locked. Try it here.",
    ai: {
      title: "AI saved building each drawer by hand",
      body: "With about 15 attachment templates to cover, I used an internal AI design tool, built by the platform team, that turns each legal spec into a drawer in Figma, a panel that slides in from the side, using the design system. I took the property improvements drawer further, into working HTML, so the backend team could start building against it.",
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
        body: "Legal adds a link and a service builds the HTML.",
      },
      {
        title: "Attachments are locked down",
        body: "Analysts can no longer rewrite the standard legal text.",
      },
      {
        title: "Every version is on record",
        body: "The template list shows who created each version and when it was approved.",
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
