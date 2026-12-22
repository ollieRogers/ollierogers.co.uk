/**
 * All site copy lives here so it can be edited in one place.
 * Follow the voice guide in CLAUDE.md: British English, plain words, warm and calm.
 */

export const links = {
  linkedin: "https://www.linkedin.com/in/ollierogers/",
  github: "https://github.com/ollieRogers",
  email: "mailto:ollie.rog@gmail.com",
  emailAddress: "ollie.rog@gmail.com",
} as const

export const site = {
  name: "Ollie Rogers",
  title: "Ollie Rogers · Fractional CTO advice on AI adoption",
  description:
    "Fractional, CTO-level advice for UK organisations getting their AI adoption in order: tooling, build versus buy, governance and people. Based in Bournemouth, working with teams across London and the UK.",
  role: "Head of Frontend Engineering at Octopus Electroverse, where I lead AI adoption. Former CTO.",
  location: "Based in Bournemouth, working with teams across London and the UK.",
}

export const hero = {
  eyebrow: "Fractional, CTO-level advice on AI adoption",
  headline: "Your teams are all using AI. Just not together.",
  subheading: "From scattered AI experiments to a plan everyone’s behind.",
  body: "I help organisations line up how they use AI: the tools, the rules and the people. So it stops being a dozen side projects and becomes something the whole business can rely on.",
}

export const problem = {
  title: "Sound familiar?",
  intro: "Most organisations I talk to aren’t short of AI. They’re short of a shared view of it.",
  points: [
    "Marketing pays for one AI tool, engineering for another, and finance hasn’t heard of either.",
    "A promising pilot that quietly stalled after a few weeks.",
    "Nobody’s quite sure what data is going into which tool.",
    "An agency quote for a ‘custom AI platform’ that’s hard to judge.",
    "Some people are flying, others haven’t started, and the gap keeps growing.",
  ],
  close:
    "None of this is a technology problem first. It’s a people and process problem with some technology in it.",
}

export const help = {
  title: "How I help",
  intro: "Three kinds of work. Most organisations start with the first and pick up the others as they go.",
  tabs: [
    {
      value: "align",
      label: "Get aligned",
      heading: "Find out where you really are",
      body: "A short, fixed-scope review. I talk to people across the business, map what’s being used and why, and look at where your data goes. You come away with a clear picture and a ranked plan for the next 90 days, including what not to do.",
      points: [
        "Conversations with teams across the business",
        "An honest inventory of the AI tools in use, paid for or not",
        "A data and risk check against UK GDPR",
        "A ranked 90-day plan, with the things to stop as well as start",
      ],
    },
    {
      value: "decide",
      label: "Decide",
      heading: "Make the big calls with someone independent",
      body: "Which tools to settle on, what to build and what to buy, and when an agency is worth the money. I’ve no products to sell and no partnerships, so the advice is just advice.",
      points: [
        "Choosing and consolidating tools",
        "Build versus buy for internal agents and automation",
        "A second opinion on vendor and agency proposals",
        "Architecture that fits the roadmap you actually have",
      ],
    },
    {
      value: "adopt",
      label: "Adopt",
      heading: "Help people change how they work",
      body: "Rules people understand, access set up properly, and support for the teams who are further behind. The aim is for AI to become part of normal work, not a side project for enthusiasts.",
      points: [
        "Short, clear guidelines for using AI at work",
        "Access, permissions and sensible defaults",
        "Hands-on sessions with teams",
        "Guardrails for internal agents, written down and tested",
      ],
    },
  ],
  footnote:
    "Work can be a one-off review or ongoing, fractional advice. Either way it’s scoped and agreed upfront.",
}

export const principles = {
  title: "How I work",
  items: [
    {
      title: "People first",
      body: "AI adoption succeeds or fails with people. I spend as much time listening to teams as I do looking at tools.",
    },
    {
      title: "Small, real steps",
      body: "Start with one or two things that will genuinely help, prove them, then grow. No grand platform on day one.",
    },
    {
      title: "Guardrails from the start",
      body: "At Octopus Electroverse our internal agents can only do what the person using them could do, are read-only by default, strip personal data before it reaches a model, and have every rule tested in code. Next on my list: proper evaluations and audit logging.",
    },
    {
      title: "Plain English",
      body: "No jargon and no hype. If I can’t explain why something’s worth doing, it probably isn’t.",
    },
  ],
}

export const background = {
  title: "Background",
  intro:
    "I started as a designer, moved into front-end engineering, and have spent most of my career leading teams, including a stint as CTO. That mix is why I care as much about how people use technology as how it’s built.",
  roles: [
    {
      period: "2021 – now",
      org: "Octopus Energy · Electroverse",
      title: "Head of Frontend Engineering",
      body: "Joined at the very start, built the web MVP and hired the front-end team. Electroverse is now used by around a third of UK EV drivers when they charge on the road. I now lead AI adoption across the business: working with product managers on AI in the roadmap, getting the right people the right tools, and designing and building our internal AI agents, including a Slack assistant connected to our issue tracker, error monitoring and documentation.",
    },
    {
      period: "2020 – 2021",
      org: "J.P. Morgan",
      title: "Lead User Interface Engineer",
      body: "Led a shared component library for a network management application, inside a large, regulated organisation.",
    },
    {
      period: "2019 – 2020",
      org: "Catapult",
      title: "Senior Frontend Engineer",
      body: "Led front end for a B2B staffing platform used across the UK and Germany, and built its design system with the design team.",
    },
    {
      period: "2018 – 2019",
      org: "Ratio",
      title: "CTO",
      body: "Led a team of four engineers and owned infrastructure, availability and the software budget. Built ClearChoice, a loan comparison product handling more than 2,000 applications a day.",
    },
    {
      period: "2014 – 2018",
      org: "Ratio",
      title: "Chief Creative Officer",
      body: "Built and led the design and front-end team, and introduced user testing and modern product practice. Ratio made the Times Tech Track 100 in 2017.",
    },
    {
      period: "2010 – 2014",
      org: "Agencies",
      title: "Designer and front-end developer",
      body: "Agency work for clients including Lufthansa Services Group and Twinings, after a degree in Graphic Design and Illustration.",
    },
  ],
  independence:
    "Advisory work sits alongside my role at Octopus Electroverse, so I keep it deliberately small. I don’t work with competitors in energy or EV charging.",
}

export const faq = {
  title: "Questions people ask",
  items: [
    {
      q: "Why not just hire an agency?",
      a: "Agencies are good at building things. The harder question is usually what to build, and whether to build at all. I’m independent: no products, no partnerships, and no reason to recommend more work than you need.",
    },
    {
      q: "We’re not a technical business. Is this for us?",
      a: "Yes. Most of the work is about people, process and decisions. I’ll explain the technical side in plain English and help you weigh up advice from others.",
    },
    {
      q: "Is our data safe?",
      a: "It’s the first thing I look at. We’ll map what’s going where, check it against UK GDPR, and set sensible defaults: the least access needed, read-only where possible, and personal data kept away from models that don’t need it.",
    },
    {
      q: "What does it cost?",
      a: "Each piece of work is scoped and priced upfront, so there are no surprises. Get in touch and we can talk it through.",
    },
    {
      q: "Is this your full-time job?",
      a: "No. I’m Head of Frontend Engineering at Octopus Electroverse, and advisory work sits alongside that. I don’t work with competitors in energy or EV charging.",
    },
  ],
}

export const contact = {
  title: "Let’s talk",
  body: "The easiest way to reach me is on LinkedIn. Tell me a little about where you are with AI and we’ll find a time to chat.",
}
