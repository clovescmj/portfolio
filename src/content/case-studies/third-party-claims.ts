import userJourneyOld from "@/assets/images/youse/user-journey-old.png";
import userJourneyNew from "@/assets/images/youse/user-journey-new.png";
import contentMap from "@/assets/images/youse/content-map.png";
import researchCanvas from "@/assets/images/youse/research-canvas.png";
import researchPlan from "@/assets/images/youse/research-plan.png";

/** The body of the third-party claims case study (Youse), in reading order. */
export const thirdPartyClaims = {
  context: {
    title: "Context",
    paragraphs: [
      "Youse is a Brazilian digital insurance company offering customizable car, home, and life insurance policies online, and one of the first to introduce peer-to-peer insurance in Brazil.",
      "As a founding product designer, I helped shape the entire buyer experience and worked on the user experience for claim analysis, third-party claims, and car inspections. Back in 2019, I joined the Claim Squad and became responsible for the end-to-end experience of Youse's claims ecosystem.",
    ],
  },
  problem: {
    title: "Problem",
    columns: [
      "It was already possible for a Youse customer to file a claim in the app, but not for the third party, the other driver involved in the accident. To formalize their side of it, a third party had no option but to call Youse's support line and go through the whole process over the phone.",
      "That call volume was a growing source of support tickets and operational cost, at odds with Youse's core strategy of being a digital-first insurer.",
    ],
  },
  understanding: {
    title: "Understanding",
    journey: {
      image: userJourneyOld,
      alt: "The third-party claim journey before: every case required a phone call to Youse's support team",
    },
    data: {
      title: "Claim Data",
      paragraphs: [
        "Third-party claims were the second most common claim type, right behind collision, representing 23% of all claims filed in a 12-month period.",
        "Third parties still had to call our support team to file a claim, and that call volume was driving a growing number of support tickets and operational cost.",
      ],
      stats: [
        {
          value: "9,877",
          label: "Total claims",
          caption: "Over a 12-month period.",
        },
        {
          value: "23%",
          label: "Third-party claim",
          caption: "2nd most common claim type.",
        },
      ],
    },
    research: {
      title: "Previous research findings",
      columns: [
        [
          "Customers are in a stressful situation, so waiting too long to talk with someone on the phone is very frustrating.",
          "Many times the third parties don't trust our customers, feeling that they won't have any support and will be left with their car damaged.",
        ],
        [
          "Customers don't want to be bothered by third parties, so they don't find it safe to give their personal phone numbers.",
          "Customers want to know if the third parties had full support from Youse and if the service was done, so they can just forget about the incident.",
        ],
      ],
    },
    opportunities: {
      title: "Opportunities",
      columns: [
        "To file a third-party claim, our customers still needed to call our support team.",
        "Youse had an increasing number of support tickets and operational cost for third-party claims.",
      ],
    },
  },
  strategy: {
    title: "Strategy & Goals",
    columns: [
      "Let customers report a third-party accident in the app, and give third parties a web-based experience to file the claim.",
      "The existing third-party claim experience was far from what Youse desired to offer to its customers and other people involved. We wanted to make it easier and offer a digital self-service experience. It was already possible to file a claim using the app, but not yet for the third-party coverage.",
    ],
  },
  solution: {
    title: "Solution",
    journey: {
      image: userJourneyNew,
      alt: "The third-party claim journey after: a self-service flow the third party completes online, no call required",
    },
    mapping: {
      title: "Content Mapping",
      body: "I mapped all the information the Claim Service and our operational team needed to file a claim, breaking it down into driver data, car data, date and address, and a description of what happened. That mapping let me work out which fields the third party could realistically provide themselves, so the flow could collect as much as possible upfront and leave less for someone to chase down later.",
      image: contentMap,
      alt: "Content map of every field needed to file a third-party claim",
    },
    prototype: {
      title: "Interactive Prototype",
      caption:
        "Filing the claim online: the third party's own flow, with no call to support",
      src: "https://embed.figma.com/proto/01LDFvddOYPR1gJceGKmWB/Third-party-Claims?node-id=5002-1405&page-id=0%3A2988&scaling=scale-down-width&content-scaling=fixed&embed-host=share&hide-ui=1",
      frameTitle: "Third-party Claims prototype",
    },
  },
  insights: {
    title: "Insights",
    test: {
      title: "Interview & Usability Test",
      paragraphs: [
        "After the final design review with the team, I set up a usability test using the prototype to validate if it was usable and understandable by our users.",
        "I built a research plan to support our research planning, ensure we had a clear goal, and make sure we could answer the following questions:",
      ],
      listLabel: "What did we want to know?",
      list: [
        "How was the user's experience as a third-party in a claim process?",
        "What's the user's perception about using our web-based process to file a claim?",
      ],
      images: [
        {
          image: researchCanvas,
          alt: "Research canvas used to plan the usability test",
          caption: "A research canvas is a tool to help organize research.",
        },
        {
          image: researchPlan,
          alt: "Research plan and usability test script",
          caption: "Research plan for interview and usability tests.",
        },
      ],
    },
    findings: {
      title: "Interview Findings",
      items: [
        {
          title: "Anguish",
          body: "They don't know what the process is like.",
        },
        {
          title: "Frustration",
          body: "File a claim without being guilty of the accident.",
        },
        {
          title: "Anxiety",
          body: "They don't know whether they will be paid or have their car repaired.",
        },
        {
          title: "Mistrust",
          body: "They do not feel that the police, the insurer, the dispatcher want to help.",
        },
      ],
      quote: {
        text: "It was very time consuming, very exhausting. I was once the victim and was going through all this disorder to receive something that was my right.",
        attribution: "Interview participant",
      },
    },
    usability: {
      title: "Usability Test",
      steps: [
        {
          title: "Step 1: Driver and car information",
          body: "It wasn't clear to the users, the third parties, whether the information requested was about them or about the insured person.",
        },
        {
          title: "Step 2: Date and address",
          body: "The person doesn't always know the zip code of the place where the accident happened, so the map helped to find the location without breaking the experience.",
        },
        {
          title: "Success screen: Claim filed",
          body: "It wasn't clear to users what would happen next. Most said they'd still call support to find out, and some took a screenshot of the confirmation just to keep a record.",
        },
      ],
    },
  },
  impact: {
    title: "Impact",
    headline:
      "Within the first four weeks after launch, 40% of third-party claims were filed through the new digital self-service journey instead of by phone.",
    body: "Support ticket volume and operational cost for third-party claims dropped as a direct result of removing the phone call requirement, though we didn't track those two as a hard percentage.",
    stats: [
      {
        value: "40%",
        label: "Third-party claims filed online",
      },
    ],
  },
  files: {
    title: "Files and Prototypes",
    links: [
      {
        label: "Third-party Claims Prototype",
        href: "https://www.figma.com/proto/01LDFvddOYPR1gJceGKmWB/Third-party-Claims?node-id=5002-1405&page-id=0%3A2988&hide-ui=1",
      },
    ],
  },
};

export type ThirdPartyClaimsBody = typeof thirdPartyClaims;
