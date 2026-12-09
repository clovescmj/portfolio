import abtest from "@/assets/images/loft/abtest.webp";
import citySelection from "@/assets/images/loft/city-selection.webp";
import fallbackHomeFeed from "@/assets/images/loft/fallback-home-feed.png";
import fallbackPropertyFeedback from "@/assets/images/loft/fallback-property-feedback.png";
import homeFeedPhone from "@/assets/images/loft/home-feed-phone.webp";
import mvp from "@/assets/images/loft/mvp.webp";
import onboardingScreens from "@/assets/images/loft/onboarding-screens.png";
import productVision from "@/assets/images/loft/product-vision.webp";
import productVisionCard from "@/assets/images/loft/product-vision-card.png";
import propertyFeedback from "@/assets/images/loft/property-feedback.webp";
import propertyFilterOnboarding from "@/assets/images/loft/property-filter-onboarding.webp";
import releasePlan from "@/assets/images/loft/release-plan.png";

/** The body of the Loft app case study, in reading order. */
export const loftApp = {
  /** Who did what, above the results. */
  overview: {
    label: "Overview",
    facts: [
      ["My role", "Founding senior product designer"],
      ["What I did", "Research, strategy and design"],
      ["Team", "With product and engineering managers"],
      ["Date", "2021—2022"],
    ],
  },
  summary: {
    stats: [
      {
        value: "+16%",
        label: "L2S rate",
        caption: "A/B test removing onboarding steps",
      },
      {
        value: "2x",
        label: "L2S rate",
        caption: "Compared to the desktop site",
      },
      {
        value: "Top 10",
        label: "Downloaded apps",
        caption: "3 months in, Home Decor and Lifestyle",
      },
      {
        value: "4+ stars",
        label: "Rating on app stores",
      },
    ],
  },
  problem: {
    eyebrow: "The problem",
    title: "Why mobile wasn’t working",
    text: "In 2021, Loft, a real estate technology company, was the only one in its sales segment without an app. Most visits came from its mobile website, which did much worse than desktop. Loft put together a team to build an app with a more personalized search, to raise lead-to-schedule (L2S) conversion and win market share.",
    stats: [
      { value: "84%", label: "Total visits", caption: "From the mobile site" },
      { value: "82%", label: "Bounce rate", caption: "66% on desktop" },
      { value: "10s", label: "Load time", caption: "2s on desktop" },
      { value: "1.4", label: "Avg. pageviews", caption: "2.2 on desktop" },
    ],
    research: "What users said",
    findings: [
      {
        title: "Desktop first",
        body: "They preferred the desktop site, and used the mobile one only when they had to, away from home.",
      },
      {
        title: "Convenience",
        body: "They had to pick the city and fill in filters on every visit.",
      },
      {
        title: "Personalization",
        body: "They wanted to hear about new properties and price changes.",
      },
      {
        title: "Performance",
        body: "Slow loading, especially of photos, made them leave.",
      },
    ],
  },
  vision: {
    title: "Product Vision",
    statement:
      "Create a unique search experience for those looking to buy a property, in a personalized and proactive way.",
    principlesTitle: "Experience Principles",
    principles: [
      "Humanized Service",
      "Safety & Trust",
      "Transparency",
      "Predictability",
      "Personalization",
    ],
    searchTitle: "Search Context",
    search: [
      {
        label: "Rational",
        items: ["Vila Mariana", "2+ beds", "Up to 80m²", "Up to R$ 900k"],
      },
      {
        label: "Emotional",
        items: ["Morning sun", "Well-lit", "Spacious", "Quiet street"],
      },
    ],
    image: productVision,
    alt: "Portrait of a smiling woman holding a plant",
    card: productVisionCard,
    cardAlt:
      "Property listing card: R$ 1.120.000, R. Borges Lagoa, Vila Mariana, 2 bedrooms, 1 suite, 1 parking spot, 85 m²",
  },
  mvp: {
    eyebrow: "MVP",
    title: "Getting into the app stores",
    text: "The goal was market share, so the sooner we were in the stores, the better. A webview with native entry screens got us there within the team’s first month. It didn’t need to be perfect. Then we moved to native flows release by release, and performance improved as we did.",
    image: mvp,
    alt: "MVP screens: a native splashscreen and welcome screen, plus five webview screens for city selection, property listing, property details, and visit scheduling",
    plan: {
      title: "Release Plan",
      image: releasePlan,
      alt: "Release plan timeline, from MVP Alpha and Beta through Release 1 launch to Release 4",
    },
  },
  onboarding: {
    eyebrow: "Onboarding",
    title: "Testing the onboarding",
    text: "My first step toward personalization was an onboarding that let new users filter by city, neighborhood and property criteria before seeing listings. I then tested it with 10 people, in interviews and usability sessions.",
    screens: {
      image: onboardingScreens,
      alt: "Five phones with the onboarding steps: welcome, buy or sell, city, neighborhoods and property criteria",
    },
    findings: {
      title: "Key Findings",
      topics: [
        {
          title: "Listings matter most",
          tag: "A/B Test",
          body: "People preferred to go straight to the listings after picking a city, and filter later.",
        },
        {
          title: "Search filters",
          body: "Some filter combinations from onboarding returned no results at all.",
        },
        {
          title: "Exploration",
          body: "People missed a map to explore a region without choosing neighborhoods.",
        },
        {
          title: "Task success",
          body: "People were able to complete the onboarding easily.",
        },
      ],
    },
    abTest: {
      title: "A/B Test",
      headline: "Conversion grew 16%",
      text: "We tested the first finding. Version B removed two steps, neighborhoods and property filters, and raised the L2S rate 16% over version A. We then changed the onboarding.",
      image: abtest,
      alt: "A/B test comparison of the onboarding flow, before and after removing the filter-first steps, with a 16% increase in L2S conversion rate",
    },
  },
  evolution: {
    eyebrow: "App evolution",
    title: "Personalizing the experience",
    text: "I designed both features, from how they work to the final screens.",
    homeFeed: {
      title: "Home Feed",
      text: "People said browsing so many properties felt overwhelming. The feed builds lists from what each person searches and views: see many places with a pool, get a list of them in your price range.",
      prototype: {
        src: "https://embed.figma.com/proto/ybSunSwwHgQMKjleqmU4V1?node-id=2022-9345&t=VmWmKHpo8vPLkJwV-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2022%3A9345&embed-host=share&hide-ui=1",
        title: "Home Feed prototype",
        fallback: fallbackHomeFeed,
        caption: "Interactive prototype that shows the interaction with Home Feed lists.",
      },
    },
    propertyFeedback: {
      title: "Property Feedback",
      text: "A like or dislike goes back into the recommendation engine, which uses that property as a reference for what to show next. It also measures satisfaction.",
      prototype: {
        src: "https://embed.figma.com/proto/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=8-7737&t=VmWmKHpo8vPLkJwV-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=8%3A7737&embed-host=share&hide-ui=1",
        title: "Property Feedback prototype",
        fallback: fallbackPropertyFeedback,
        caption:
          'Interactive prototype that shows the interaction with "like" and "dislike" buttons of the property feedback banner.',
      },
    },
  },
  highlights: {
    eyebrow: "Highlights",
    title: "What the app achieved",
    text: "The numbers after launch, and how the team worked to get there.",
    results: {
      title: "Results",
      stats: [
        { value: "+16%", label: "L2S rate", caption: "Removing onboarding steps" },
        { value: "2x", label: "L2S rate", caption: "App compared with desktop" },
        {
          value: "Top 10",
          label: "Downloaded apps",
          caption: "Home Decor and Lifestyle",
        },
        { value: "4+", label: "Star rating", caption: "On the app stores" },
      ],
    },
    process: {
      title: "Process",
      topics: [
        {
          title: "Team integration",
          body: "Working closely with product and engineering kept everyone aligned on what we agreed.",
        },
        {
          title: "Documentation",
          body: "A written release plan kept the team and stakeholders agreed on what to deliver.",
        },
        {
          title: "Dual track",
          body: "Design and development ran side by side, which helped quality and speed.",
        },
        {
          title: "Data",
          body: "Data guided our decisions, like the A/B test that cut two onboarding steps.",
        },
        {
          title: "User research",
          body: "Research changed some of our paths, like the onboarding, and confirmed others.",
        },
      ],
    },
  },
  samples: {
    title: "Samples",
    columns: [
      [
        {
          image: citySelection,
          alt: "Recording of the city selection step, tilted in 3D",
        },
        {
          image: propertyFilterOnboarding,
          alt: "Property criteria filter screen: price, area, bedrooms, suites and parking",
        },
      ],
      [
        {
          image: homeFeedPhone,
          alt: "Home Feed screen with personalized property recommendation lists",
        },
        {
          image: propertyFeedback,
          alt: "Recording of the property feedback banner: tapping like or dislike, then the schedule-a-visit button",
        },
      ],
    ],
  },
  files: {
    title: "Files and Prototypes",
    links: [
      {
        label: "Loft App",
        href: "https://www.figma.com/design/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=0-1&p=f&t=uRP8KygdEZuqC5gy-0",
      },
      {
        label: "User Setup Prototype",
        href: "https://www.figma.com/proto/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=1-5896&p=f&viewport=59%2C932%2C0.28&t=T7CbjHFrZBjwV0Ai-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A5890&page-id=0%3A1&hide-ui=1",
      },
      {
        label: "City Selection Prototype",
        href: "https://www.figma.com/proto/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=5-10885&page-id=0%3A1&starting-point-node-id=5%3A10885&scaling=scale-down&content-scaling=fixed&hide-ui=1",
      },
      {
        label: "Home Feed Prototype",
        href: "https://www.figma.com/proto/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=2022-9345&page-id=2%3A5281&starting-point-node-id=2022%3A9345&hide-ui=1",
      },
      {
        label: "Property Feedback Interaction",
        href: "https://www.figma.com/proto/ybSunSwwHgQMKjleqmU4V1/Loft-App?node-id=8-7737&viewport=1%2C1029%2C0.5&t=gjSm7qoWJLV5vRdD-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=8%3A7737&page-id=2%3A5282&hide-ui=1",
      },
    ],
  },
} as const;

export type LoftAppBody = typeof loftApp;
