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
    title: "Why templates were a risk",
    text: "In 2026, QuintoAndar was preparing for its IPO and needed to eliminate compliance risks built up over the years. This project was one of eight initiatives to do that. My team, FR Transact, handled rentals from offer to contract signing.",
    image: processOld,
    alt: "The old process in two flows. New contract version: Legal updates the content and opens a ticket, then engineering codes, tests, deploys and rolls it out, which takes 4 to 6 weeks. Attachment creation: Legal writes a Google Docs document, then Operations fills a spreadsheet, copies the text into a legacy tool and replaces the variables by hand, a compliance risk.",
    painPoints: {
      title: "Pain Points",
      topics: [
        {
          title: "Legal depends on engineering",
          body: "Legal owns the content of the contract templates, but engineering has to implement every change.",
        },
        {
          title: "Open editing",
          body: "Analysts could edit any attachment clause, and a single mistake could create a legal risk.",
        },
        {
          title: "No audit trail",
          body: "No record of who changed what, a serious gap ahead of the IPO.",
        },
      ],
    },
    interviews: {
      eyebrow: "From the interviews",
      title: "The freedom analysts needed was also the risk",
      lead: "Every negotiation has details a standard template can’t cover.",
      paragraphs: [
        "I interviewed five Operations analysts and three people from Legal. The analysts needed to edit attachments to fit each negotiation, and that freedom was exactly what created the risk. Work done by hand across parallel tools could put errors into the contract, and Legal feared an edit could expose the company.",
      ],
    },
  },
  solution: {
    eyebrow: "Solution",
    title: "Bringing every template into one place",
    text: "I designed a system in MagicLink, the company’s internal tools platform, that lets the Legal team create and manage contract and attachment templates, so Legal no longer waits on engineering to code each change.",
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
    title: "Handing the process to Legal",
    text: "Legal now submits its own templates, and a service implements them.",
    body: "Legal still writes and reviews each template in its own documents. Then, in MagicLink, it adds a summary of the change and the Google Sheets link, and submits it. A backend service turns the document into HTML, with no engineer coding the change. For now, engineering reviews each version and tests it in staging, a guardrail until the service is proven. After that, Legal will do it all on its own.",
    image: creationProcess,
    alt: "The new contract and attachment version creation process, from template upload through review to publication",
  },
  attachments: {
    eyebrow: "For Operations",
    title: "Editing without touching the legal text",
    text: "Analysts still adapt each contract, but only through the variables Legal defined.",
    body: "From the client’s contract page, they pick a template Legal set up, fill in its variables and preview the final document. The few cases a template can’t cover will get their own open field, which is easier to control. With the legal text locked, a mistake can no longer change it.",
    ai: {
      title: "Designing 15 screens with AI",
      body: "With about 15 attachment templates to cover, I used an internal AI design tool to turn Legal’s documents and their specs into screens in Figma, built with the design system. I then took one of them, the property improvements screen shown here, into working HTML, so the backend team could start building against it.",
    },
    prototype: {
      src: "/files/add-attachment.html",
      title: "Property improvements attachment drawer prototype",
    },
  },
  impact: {
    eyebrow: "Highlights",
    title: "What changed",
    text: "Each pain point from the start now has an answer.",
    results: [
      {
        title: "Templates go live without coding",
        body: "Legal submits a new version and the contract is implemented automatically. For now, engineering only reviews it.",
      },
      {
        title: "Analysts adapt contracts safely",
        body: "They edit only the variables Legal defined, so a mistake can no longer change the legal text.",
      },
      {
        title: "The audit gap is closed",
        body: "Every version records who created it and when it was approved, ahead of the IPO.",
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
