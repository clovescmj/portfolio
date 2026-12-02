import quoteMark from "@/assets/images/about/quote.svg";

/** A paragraph as runs of text; the ones in `[bold, "…"]` form are emphasised. */
export type RichText = readonly (string | readonly ["bold", string])[];

/** The "About me" page, in reading order. */
export const about = {
  title: "About me",
  /** Not shown on the page (the hero says it): the description search engines get. */
  lead: "With over 12 years of experience designing digital products, I bridge high-quality design craft and strategic business impact.",
  expertise: {
    title: "Expertise",
    items: [
      "Lead design initiatives across multiple products and teams.",
      "Partner directly with product and engineering to turn ambiguous problems into a plan the team can execute.",
      "Bring AI into design workflows to make production repeatable at scale.",
      "Craft visually compelling interfaces and high-fidelity prototypes.",
      "Apply UX research, usability testing and data analysis to build intuitive, goal-driven products.",
      "Mentor designers to develop their craft and advance their career.",
    ],
  },
  achievements: {
    title: "Achievements",
    items: [
      {
        company: "Loft",
        body: [
          "I led the design of the Loft app from the ground up (0-1), achieving a ",
          ["bold", "4-star rating"],
          " and ranking among the ",
          ["bold", "top 10 downloaded apps"],
          " in the “Lifestyle” and “Home Decor” categories on both the App Store and Play Store within the ",
          ["bold", "first three months after launch"],
          ".",
        ],
      },
      {
        company: "unico IDtech",
        body: [
          "I planned a career development strategy for a team member, focused on improving technical skills and increasing the visibility of their work with stakeholders. Over two six-month performance review cycles, they received ",
          ["bold", "5/5 ratings"],
          " and ",
          ["bold", "approval for salary increases"],
          ", and in the most recent cycle, the ",
          ["bold", "performance committee approved their promotion to a senior position"],
          ".",
        ],
      },
      {
        company: "Youse Seguros",
        body: [
          "I led the discovery and design of a new third-party claim filing experience. Within the first month, ",
          [
            "bold",
            "40% of third-party claims were filed through the new digital self-service journey",
          ],
          ", reducing support ticket volume and operational cost that used to come from every claim requiring a phone call.",
        ],
      },
    ] satisfies readonly { company: string; body: RichText }[],
  },
  experience: {
    title: "Latest Experiences",
    items: [
      { years: "2024—Present", company: "QuintoAndar", role: "Staff Product Designer" },
      {
        years: "2022—2024",
        company: "unico IDtech",
        role: "Senior Product Designer / Design Manager",
      },
      { years: "2021—2022", company: "Loft", role: "Senior Product Designer" },
      { years: "2021—2021", company: "SumUp", role: "Product Design Specialist" },
      { years: "2016—2021", company: "Youse", role: "Product Design Specialist" },
    ],
  },
  quote: {
    mark: quoteMark,
    text: "You cannot understand good design if you do not understand people; design is made for people.",
    author: "Dieter Rams",
  },
  recommendations: {
    title: "Recommendations",
    items: [
      {
        quote:
          "I saw firsthand his unwavering commitment and impressive skills as a Senior Product Designer, with an impeccable visual eye and a real care for process and UX culture. He then grew into a dedicated Design Lead who made a meaningful impact on the lives of the people he led.",
        name: "Rafael Burity",
        role: "Former Design Manager at unico IDtech",
        linkedin: "https://www.linkedin.com/in/rafaelburity/",
      },
      {
        quote:
          "I highly recommend Clóves both as an expert design professional and as a fair leader who truly cares about the technical and behavioral development of the people on his team.",
        name: "Rhânia Marcela",
        role: "Former Product Designer at unico IDtech",
        linkedin: "https://www.linkedin.com/in/rhaniamarcela/",
      },
      {
        quote:
          "He is very methodical and is always looking for new ways to approach design. During the time I worked with him, I grew a lot and learned to prioritize and structure my processes better.",
        name: "Teresa Alencar",
        role: "Former Product Designer at Loft",
        linkedin: "https://www.linkedin.com/in/teresacalencar/",
      },
      {
        quote:
          "I was always impressed by Clóves's ability to lead meetings and influence people and the organization with his ideas, even people who initially had completely different views.",
        name: "Vinícius Pio",
        role: "Former Product Designer at unico IDtech",
        linkedin: "https://www.linkedin.com/in/viniciuspio/",
      },
    ],
  },
  beyondWork: {
    title: "Beyond Work",
    label: {
      text: "small batch record label",
      href: "https://forkha.bandcamp.com/",
    },
    extension: {
      text: "Daily Recs",
      href: "https://chromewebstore.google.com/detail/daily-recs-for-bandcamp/fefclbgoafhlnelkmbhcjbafoimgnako",
    },
  },
} as const;
