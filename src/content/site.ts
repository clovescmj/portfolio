export const site = {
  name: "Clóves Cardoso",
  title: "Clóves Cardoso — Staff Product Designer",
  description:
    "A Staff Product Designer with over 12 years of experience designing digital products, bridging high-quality design craft and strategic business impact.",
  hero: {
    greeting: "Hi!",
    intro: "I'm Clóves.",
    portraitAlt: "Black-and-white portrait of Clóves wearing a cap and glasses",
  },
  footer: "Designed by Clóves Cardoso, coded with AI.",
  /** Label of the button that leads to the About me page. */
  about: "About me",
  /** The e-mail address is not here: it comes from the environment (`EmailLink`). */
  links: [
    { label: "Contact", kind: "email" },
    {
      label: "LinkedIn",
      kind: "external",
      href: "https://linkedin.com/in/clovescardoso",
    },
    { label: "Resumé", kind: "download", href: "/files/Cloves%20Resume.pdf" },
  ],
} as const;
