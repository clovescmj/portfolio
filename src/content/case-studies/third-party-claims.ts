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
      "As a founding product designer, in 2019 I joined the Claim Squad, responsible for the end-to-end claims experience.",
    ],
  },
  problem: {
    title: "Problem",
    columns: [
      "Youse customers could already file a claim in the app, but the third party, the other driver involved in the accident, couldn’t. To formalize their side of it, a third party had no option but to call Youse's support line and go through the whole process over the phone.",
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
        "Let third parties file online, without waiting on the phone.",
        "Keep customers’ phone numbers private, and tell them when the third party’s case is resolved.",
      ],
    },
  },
  strategy: {
    title: "Strategy & Goals",
    columns: [
      "Let customers report a third-party accident in the app, and give third parties a web-based experience to file the claim.",
      "Take third-party claims off the phone, cutting support tickets and cost.",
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
        "I wrote a research plan with a clear goal and two questions to answer:",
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
          caption: "The research canvas I used to plan the test.",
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
          title: "Uncertainty",
          body: "They don't know what the process is like.",
        },
        {
          title: "Frustration",
          body: "Having to file a claim for an accident that wasn’t their fault.",
        },
        {
          title: "Anxiety",
          body: "They don't know whether they will be paid or have their car repaired.",
        },
        {
          title: "Mistrust",
          body: "They don’t feel that the police, the insurer or anyone else involved wants to help.",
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
          body: "Users, the third parties, couldn’t tell whether we were asking about them or about the insured person. I made it clear the questions were about them.",
        },
        {
          title: "Step 2: Date and address",
          body: "Users said they wouldn’t know the zip code of the place where the accident happened. The map in the flow already solved it: they mark the spot and the zip code fills in on its own.",
        },
        {
          title: "Success screen: Claim filed",
          body: "Users didn’t know what would happen next. Most said they’d still call support to find out, and some took a screenshot of the confirmation just to keep a record. I added the next steps: a confirmation by email and SMS, the claim analysis and its result.",
        },
      ],
    },
  },
  impact: {
    title: "Impact",
    headline:
      "Within the first four weeks after launch, 40% of third-party claims came in through the new digital self-service journey instead of by phone.",
    body: "Support tickets and operational cost for third-party claims went down, though we didn’t measure by how much.",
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
