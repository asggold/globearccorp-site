export interface Service {
  slug: string;
  title: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  heroLines: string[];
  intro: string;
  image: string;
  imageAlt: string;
  problems: string[];
  includes: { title: string; body: string }[];
  outcomes: string[];
  categories: string[];
  faqs: { q: string; a: string }[];
}

export const services: Service[] = [
  {
    slug: 'business-process-management',
    title: 'Business Process Management',
    short:
      'Map, analyze and improve your end-to-end processes, with the risks and controls built into the process itself.',
    metaTitle: 'Business Process Management Consulting in Richmond, VA',
    metaDescription:
      'Business process management (BPM) consulting from GlobeArc Corp: process mapping, process improvement, risk and control mapping, and process documentation that prepares you for automation and AI.',
    heroLines: ['Business process', 'management.'],
    intro:
      'Most organizations know their processes could be better. Fewer can see them end to end. We help you map how work really gets done, find what slows it down, and redesign it with the people who run it every day.',
    image: '/images/photos/hero-experience.jpg',
    imageAlt: 'A consultant mapping a process on a wall of sticky notes',
    problems: [
      'Work crosses teams and systems, and nobody owns the whole process',
      'Workarounds and handoffs hide the real cost and delay',
      'Risks are tracked in one place and processes are documented in another',
      'You want to automate or use AI, but the process is not documented well enough to start',
    ],
    includes: [
      {
        title: 'Process discovery and mapping',
        body: 'Current state process models built with the teams who do the work, at the level of detail your decisions need.',
      },
      {
        title: 'Process improvement',
        body: 'Bottleneck, waste and handoff analysis using Lean and Six Sigma methods, with a future state the teams can actually adopt.',
      },
      {
        title: 'Risk and control mapping',
        body: 'Where risks occur in each process step, which controls cover them, and where the gaps are.',
      },
      {
        title: 'Automation and AI readiness',
        body: 'Process documentation that shows which tasks and processes are ready to automate, and what has to be fixed first.',
      },
    ],
    outcomes: [
      'A shared, end-to-end view of how work flows',
      'Fewer handoffs, delays and duplicated effort',
      'Controls mapped to the risks they manage',
      'A clear starting point for automation',
    ],
    categories: ['Process Improvement', 'Risk Management'],
    faqs: [
      {
        q: 'What is business process management (BPM)?',
        a: 'BPM is the discipline of documenting, analyzing, improving and governing the way work flows across an organization. It looks at the whole process from start to finish, across teams and systems, rather than one department at a time.',
      },
      {
        q: 'How long does a process mapping and improvement engagement take?',
        a: 'It depends on scope. Mapping and improving a single end-to-end process typically takes a few weeks, while a broader program across several processes is planned in phases. We agree on scope and timeline before any work starts.',
      },
      {
        q: 'Do we need special software to get started?',
        a: 'No. We can start with the tools you already have, from simple flowcharts to an enterprise BPM platform. If a dedicated tool would help, we will tell you why and help you choose, but the method matters more than the tool.',
      },
      {
        q: 'How does process documentation help with automation and AI?',
        a: 'Automation and AI need clear instructions: the steps, who is responsible and how exceptions are handled. Documented processes show which tasks are ready to automate and which need fixing first, which reduces rework and failed projects.',
      },
    ],
  },
  {
    slug: 'enterprise-architecture',
    title: 'Enterprise Architecture Alignment',
    short:
      'Connect strategy to the capabilities, applications and data that deliver it, so every technology investment maps to an outcome.',
    metaTitle: 'Enterprise Architecture Consulting in Richmond, VA',
    metaDescription:
      'Enterprise architecture consulting from GlobeArc Corp: business capability mapping, application portfolio rationalization, and architecture reporting for mergers, acquisitions and transformation.',
    heroLines: ['Enterprise', 'architecture.'],
    intro:
      'Enterprise architecture earns its keep when it connects strategy to execution. We help you build an architecture practice that answers real business questions, from which applications to retire to how two companies should come together.',
    image: '/images/photos/timeline-2016.jpg',
    imageAlt: 'A consultant drawing a system diagram on a whiteboard',
    problems: [
      'Architecture models exist, but leaders do not use them to make decisions',
      'Too many applications do the same job, and nobody knows what they cost',
      'A merger, acquisition or divestiture needs answers fast',
      'Strategy and technology investments are not clearly connected',
    ],
    includes: [
      {
        title: 'Business capability mapping',
        body: 'A capability map that shows what your business does, how well it does it, and which systems support it.',
      },
      {
        title: 'Application portfolio rationalization',
        body: 'Technical condition, business value and cost for each application, with clear retire, replace or invest decisions.',
      },
      {
        title: 'M&A and integration support',
        body: 'Capability overlaps, application and data landscapes, and integration readiness reports for mergers, acquisitions and divestitures.',
      },
      {
        title: 'Architecture practice setup',
        body: 'The data, governance and reporting an architecture team needs to stay current and useful, including where AI genuinely helps.',
      },
    ],
    outcomes: [
      'Technology investments mapped to business outcomes',
      'A smaller, better-understood application portfolio',
      'Faster, better-informed integration decisions',
      'An architecture practice leaders rely on',
    ],
    categories: ['Enterprise Architecture', 'Digital Transformation'],
    faqs: [
      {
        q: 'What does enterprise architecture alignment mean?',
        a: 'It means connecting your business strategy to the capabilities, processes, applications and data that deliver it, so leaders can see how a decision in one area affects the others and where technology money is best spent.',
      },
      {
        q: 'Can you help if we already have an enterprise architecture team?',
        a: 'Yes. Many engagements support an existing team, for example by setting up capability maps, improving data quality in the architecture repository, or producing the reports leaders need for a specific decision.',
      },
      {
        q: 'How does enterprise architecture help with mergers and acquisitions?',
        a: 'It gives you a clear view of overlapping capabilities, duplicate applications, data flows and integration risks on both sides, so integration plans are realistic and decisions are made early instead of discovered late.',
      },
      {
        q: 'Do you work with a specific enterprise architecture tool?',
        a: 'We have worked with a range of enterprise architecture and BPM platforms and are not tied to any one vendor. We work in the tool you have, or help you decide what you need.',
      },
    ],
  },
  {
    slug: 'business-operations-analysis',
    title: 'Business and Operations Analysis',
    short:
      'Find the bottlenecks, handoffs and duplicated effort that slow your operations down, and size the opportunity to fix them.',
    metaTitle: 'Business and Operations Analysis Consulting in Richmond, VA',
    metaDescription:
      'Business and operations analysis from GlobeArc Corp: process heatmaps, value stream analysis, RACI models and process consolidation across teams, regions and business units.',
    heroLines: ['Business and', 'operations analysis.'],
    intro:
      'Before you restructure, reorganize or buy new tools, it pays to know where the time and money actually go. We analyze your operations with the data you have and the people who know the work, then show you where the biggest opportunities are.',
    image: '/images/photos/timeline-2013.jpg',
    imageAlt: 'A large open-plan operations office',
    problems: [
      'Several teams or regions do the same work in different ways',
      'Nobody is sure who is responsible, accountable, consulted or informed',
      'Costs are under pressure and you need options beyond headcount cuts',
      'Value streams cross business units with no single view',
    ],
    includes: [
      {
        title: 'Process heatmaps and value streams',
        body: 'A visual view of where delays, rework and cost concentrate across your operations.',
      },
      {
        title: 'Roles and responsibilities (RACI)',
        body: 'Clear ownership for every step and decision, agreed with the teams involved.',
      },
      {
        title: 'Process consolidation',
        body: 'Bringing variations of the same process together into a smaller set of global or shared processes.',
      },
      {
        title: 'Opportunity sizing',
        body: 'The likely impact of each improvement, so you can prioritize with confidence.',
      },
    ],
    outcomes: [
      'Fewer process variations to support',
      'Clear ownership and accountability',
      'A prioritized list of improvements with sized benefits',
      'Options to manage cost without losing capability',
    ],
    categories: ['Process Improvement', 'Enterprise Architecture'],
    faqs: [
      {
        q: 'What is a process heatmap?',
        a: 'A process heatmap is a visual view of your processes, colored by where delays, rework, cost or risk concentrate. It helps leaders see at a glance where improvement will have the biggest impact.',
      },
      {
        q: 'What is a RACI model and why does it matter?',
        a: 'A RACI model shows who is Responsible, Accountable, Consulted and Informed for each step or decision. Clear ownership reduces handoff delays, duplicated work and decisions that fall through the cracks.',
      },
      {
        q: 'Can you help consolidate processes across regions or business units?',
        a: 'Yes. We compare how different teams do the same work, agree on a standard way with the people involved, and bring many variations together into a small set of shared or global processes.',
      },
      {
        q: 'What data do you need to start?',
        a: 'Whatever you already have: process documents, system reports, volumes and cycle times. We combine it with interviews and workshops with the people who do the work, so a lack of perfect data is not a reason to wait.',
      },
    ],
  },
  {
    slug: 'management-strategic-consulting',
    title: 'Management and Strategic Consulting',
    short:
      'Turn strategy into objectives and measures your teams can own, and keep improvement going after the project ends.',
    metaTitle: 'Management and Strategic Consulting in Richmond, VA',
    metaDescription:
      'Management and strategic consulting from GlobeArc Corp: strategy deployment, objectives and measures, governance, continuous improvement programs and process improvement training.',
    heroLines: ['Management and', 'strategic consulting.'],
    intro:
      'Strategy only matters if it reaches the work. We help leaders cascade objectives into measures teams can own, set up the governance to keep them on track, and build the skills to keep improving long after we leave.',
    image: '/images/photos/timeline-2018.jpg',
    imageAlt: 'A team meeting in a glass-walled conference room',
    problems: [
      'Strategic objectives do not connect to what teams measure day to day',
      'Improvement programs lose momentum after the first wins',
      'Governance is either missing or slows everything down',
      'Teams need process improvement skills, not just a one-time project',
    ],
    includes: [
      {
        title: 'Strategy deployment',
        body: 'Cascading strategic objectives into team objectives and measures, and rolling results back up.',
      },
      {
        title: 'Governance and operating rhythm',
        body: 'Steering committees, decision rights and review cycles that keep work moving.',
      },
      {
        title: 'Continuous improvement programs',
        body: 'The structure, measures and habits that keep improvement going year after year.',
      },
      {
        title: 'Training and enablement',
        body: 'Process improvement and Six Sigma training programs built around your own processes and tools.',
      },
    ],
    outcomes: [
      'A clear line of sight from strategy to daily work',
      'Governance that speeds decisions up',
      'Improvement that lasts beyond the project',
      'Teams with the skills to keep improving',
    ],
    categories: ['Leadership', 'Digital Transformation'],
    faqs: [
      {
        q: 'What is strategy deployment?',
        a: 'Strategy deployment is the practice of cascading strategic objectives into team-level objectives and measures, then rolling results back up, so everyone can see how their work contributes to the strategy.',
      },
      {
        q: 'How do you keep improvements going after the project ends?',
        a: 'We put the governance, measures, review cycles and skills in place before we step back, so ownership sits with your teams rather than with us.',
      },
      {
        q: 'Do you offer process improvement or Six Sigma training?',
        a: 'Yes. We build training programs around your own processes, tools and examples, from awareness sessions to deeper practitioner programs.',
      },
      {
        q: 'Can GlobeArc Corp provide interim leadership?',
        a: 'Yes. For a defined period, we can lead a process or architecture function while you build or rebuild your team, then hand it over with a clear plan.',
      },
    ],
  },
];

export const engagements = {
  eyebrow: 'Ways to work together',
  title: 'Advisory engagements.',
  intro:
    'Every engagement is scoped to what you need. These are the most common ways organizations bring GlobeArc Corp in.',
  items: [
    {
      title: 'Assessments',
      body: 'A focused review of a process, an architecture practice or an operation, with findings and priorities.',
    },
    {
      title: 'Roadmaps',
      body: 'A practical, sequenced plan that connects where you are today to where you want to be.',
    },
    {
      title: 'M&A and rationalization support',
      body: 'Capability, application and process analysis for mergers, acquisitions, divestitures and portfolio cleanup.',
    },
    {
      title: 'Process mapping and documentation',
      body: 'Clear, current process documentation your teams, auditors and automation projects can rely on.',
    },
    {
      title: 'Interim and fractional leadership',
      body: 'Experienced process or architecture leadership for a defined period while you build or rebuild a team.',
    },
    {
      title: 'Training and enablement',
      body: 'Workshops and programs that build lasting process improvement and architecture skills in your teams.',
    },
  ],
};

export const servicesPage = {
  meta: {
    title: 'Consulting Services',
    description:
      'Business process management, enterprise architecture, operations analysis and strategic consulting from GlobeArc Corp in Richmond, Virginia.',
  },
  hero: {
    lines: ['Consulting', 'services.'],
    intro:
      'GlobeArc Corp helps organizations improve how work gets done and connect it to the technology and strategy behind it. Here is where we help, and how we can work together.',
  },
  labels: {
    problems: 'Sound familiar?',
    includes: 'What we help with',
    outcomes: 'What you get',
    related: 'Related articles',
    more: 'Learn more',
    other: 'Other services',
    faq: 'Frequently asked questions',
    results: 'Results we have delivered',
    allResults: 'All case studies',
  },
};
