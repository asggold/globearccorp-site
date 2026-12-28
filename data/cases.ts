// Case studies. Every story leads with the value the customer received.
// Client names are withheld on purpose; describe clients in general terms only.

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string; // matches an id in data/industries.ts
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroLines: string[];
  valueHeadline: string;
  image: string;
  imageAlt: string;
  stats: { value: string; label: string }[];
  challenge: string[];
  value: string[];
  approach: string[];
  services: string[]; // service slugs from data/services.ts
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'biopharma-automation-readiness',
    client: 'A global biopharmaceutical company',
    industry: 'life-sciences',
    title: 'Putting automation spend where it pays off',
    metaTitle: 'Automation Readiness Case Study: Biopharma',
    metaDescription:
      'How a readiness review of 250+ processes at a global biopharmaceutical company found the 10 ready to automate first and avoided costly builds on the rest.',
    heroLines: ['Automation spend', 'that pays off.'],
    valueHeadline:
      'A readiness review of more than 250 processes found the roughly 10 worth automating, kept money and effort off the rest, and gave leadership a clear, defensible answer on where AI and automation would pay off.',
    image: '/images/journal/process-documentation-for-ai-and-automation.jpg',
    imageAlt: 'Process documentation being reviewed for automation readiness',
    stats: [
      { value: '250+', label: 'processes reviewed' },
      { value: '~10', label: 'ready for automation' },
      { value: '0', label: 'builds wasted on processes that were not ready' },
    ],
    challenge: [
      'Teams across the business had more than 250 processes they wanted to automate, and the momentum to move ahead was strong. The open question was which of those processes were ready to automate now, and which would cost money and effort without paying off yet.',
      'Like most organizations, the processes were documented for people to follow rather than for automation to run. Process models, RACI charts and the links between each process and its supporting applications needed more detail before a build team could rely on them.',
    ],
    value: [
      'Automation money and effort stayed off processes that were not ready, so no builds were wasted',
      'A prioritized roadmap: which processes to automate first and which foundations to fix before automating the rest',
      'Leadership got a clear, defensible answer on where AI and automation would actually pay off',
      'New standards adopted: BPMN modeling, complete RACI, and applications linked to the CMDB',
      'The readiness review became a repeatable step before new automation requests are approved',
    ],
    approach: [
      'Reviewed more than 250 processes against a foundation readiness check: BPMN models, complete RACI, linked applications and clear ownership',
      'Scored the ready processes on value, complexity and readiness, including where each process runs across sites, regions and organizational units and whether it supports a strategic initiative',
      'Sorted every process into a clear decision: automate now, fix the foundation first, redesign then automate, or leave it alone, and recommended waiting on every process that was not ready, with the reason for each',
      'Set the modeling, RACI and CMDB standards that move more processes into the "ready" group over time',
    ],
    services: ['business-process-management', 'enterprise-architecture', 'business-operations-analysis'],
  },
  {
    slug: 'federal-flight-test-planning',
    client: 'A federal flight test organization',
    industry: 'public-sector',
    title: 'More test flights from the same resources',
    metaTitle: 'Flight Test Process Improvement Case Study',
    metaDescription:
      'How standard flight test planning processes let a federal flight test organization fit more test flights into each cycle with the same aircraft and crews.',
    heroLines: ['More test flights,', 'same resources.'],
    valueHeadline:
      'Test units covered every requirement in the best way with the resources they already had, fitting more weapons testing and flight hours into each cycle. Both enterprise projects were recognized with a command-level team award.',
    image: '/images/photos/hero-flight-test.jpg',
    imageAlt: 'A two-seat fighter jet on the flight line',
    stats: [
      { value: '2', label: 'award-winning enterprise projects' },
      { value: 'More', label: 'test flights in every cycle' },
    ],
    challenge: [
      'Weapons testing and flight hours had to fit inside fixed timeframes, using aircraft, ranges and crews that were limited and expensive.',
      'Planning, engineering and flight teams each held part of the process, and the handoffs between them made it hard to see whether every test requirement was being covered in the most efficient way.',
    ],
    value: [
      'Units made sure every test requirement was covered in the best way, using the resources they already had',
      'More test flights in each cycle, with testing programs kept on schedule',
      'Better use of aircraft, ranges and crews',
      'Clearer handoffs between the planning, engineering and flight teams',
      'Standard processes reused across other units',
    ],
    approach: [
      'Modeled the end-to-end flight test planning process with the teams who plan, engineer and fly the tests',
      'Found where handoffs, rework and scheduling gaps were costing flight time',
      'Designed standard processes that other units could adopt',
      'Led two enterprise implementation projects to put the new processes into everyday use',
    ],
    services: ['business-process-management', 'business-operations-analysis'],
  },
  {
    slug: 'process-modeling-standards-financial-services',
    client: 'A Fortune 500 financial services and insurance company',
    industry: 'financial-services',
    title: 'Process standards the company now runs itself',
    metaTitle: 'BPMN Standards and Training Case Study: Insurance',
    metaDescription:
      'How BPMN modeling standards and training at a Fortune 500 insurer made processes consistent and easy to find, then became an internal program.',
    heroLines: ['Process standards', 'that last.'],
    valueHeadline:
      'BPMN standards and training made processes consistent and easy to find for everyone involved, made documentation faster, and became a program the company now runs on its own.',
    image: '/images/photos/timeline-2016.jpg',
    imageAlt: 'A process flowchart being drawn on a whiteboard',
    stats: [
      { value: '~80', label: 'people trained in the first phase' },
      { value: '6-month', label: 'process review standard' },
    ],
    challenge: [
      'Processes were documented in different ways by different teams, which made them hard to find, compare and trust.',
      'The company wanted a consistent way to model and maintain its processes, and the skills to keep doing it without relying on outside help.',
    ],
    value: [
      'Processes became consistent and easier to find for anyone with a role in them (everyone in the RACI)',
      'Documenting a process got faster',
      'A 6-month review standard keeps processes current instead of letting them go stale',
      'Training moved to an internal program, so the capability stays with the company',
    ],
    approach: [
      'Worked with the training department to set BPMN modeling standards and conventions',
      'Built a process modeling training program and trained around 80 people in the first phase',
      'Tied every process to the people responsible for it through RACI',
      'Prepared internal trainers to run the program going forward',
    ],
    services: ['business-process-management'],
  },
  {
    slug: 'insurance-underwriting-decision-automation',
    client: 'A U.S. insurance company',
    industry: 'financial-services',
    title: 'Faster underwriting decisions without the spreadsheet',
    metaTitle: 'Underwriting Decision Automation Case Study',
    metaDescription:
      'How an insurer moved underwriting and coverage decisions out of a complex spreadsheet into DMN models and a rules engine, and gave applicants faster answers.',
    heroLines: ['Faster decisions,', 'same rules.'],
    valueHeadline:
      'Moving underwriting and coverage rules out of a multi-tab spreadsheet and into an automated rules engine got applicants their decisions much faster, with fewer handoffs and no dependence on one team.',
    image: '/images/photos/case-decision-table.jpg',
    imageAlt: 'Illustration of a decision table that turns applicant details, risk factors and requested coverage into a coverage decision',
    stats: [
      { value: '~6 months', label: 'to move the decisions into the rules engine' },
      { value: 'Same', label: 'decisions, made much faster' },
    ],
    challenge: [
      'Several underwriting and coverage decisions, including whether to accept an applicant and what coverage values to offer, ran on one complex spreadsheet with many tabs. Applicants faced long delays while they waited for an answer.',
      'Data was re-keyed by hand, versions were emailed back and forth, and errors crept in from time to time. Only one team knew how the spreadsheet worked, so every decision depended on them.',
    ],
    value: [
      'Applicants got decisions much faster',
      'The business kept the same decisions, so the way it accepted and covered risk did not change',
      'Fewer handoffs between the application and the answer',
      'No more dependence on the one team that knew how the spreadsheet worked',
    ],
    approach: [
      'Reviewed the underwriting and coverage decision processes and found where the spreadsheet was causing the delays',
      'Recommended separating the decision rules from the process and modeling them in DMN (Decision Model and Notation), the standard for documenting business decisions',
      'Recommended running those models in an automated rules engine in place of the spreadsheet',
      'The company made the change in about six months, keeping the same decisions',
    ],
    services: ['business-process-management', 'business-operations-analysis'],
  },
  {
    slug: 'help-desk-process-consolidation',
    client: 'A global facilities services provider',
    industry: 'manufacturing',
    title: 'Faster incident resolution with one way of working',
    metaTitle: 'Help Desk Process Consolidation Case Study',
    metaDescription:
      'How merging 24+ client-specific help desk processes into 2 to 3 global ones sped up incident resolution and lowered the cost of a global call center.',
    heroLines: ['Faster incident', 'resolution.'],
    valueHeadline:
      'Merging more than 24 client-specific help desk processes into 2 to 3 global processes got issues resolved faster, simplified agent training and lowered the cost of running the call center.',
    image: '/images/photos/hero-help-desk.jpg',
    imageAlt: 'Help desk agents wearing headsets at their workstations',
    stats: [
      { value: '24+', label: 'client-specific processes before' },
      { value: '2–3', label: 'global processes after' },
    ],
    challenge: [
      'A call center in Manila supported facility management for several client companies across multiple countries.',
      'Each client had its own help desk process, so agents had to learn and follow many different procedures, and service levels and reporting varied from client to client.',
    ],
    value: [
      'Faster incident resolution: standard processes got service restored sooner, while root cause analysis continued through problem management',
      'Agents trained once on a standard process instead of many client-specific procedures',
      'Consistent service levels and reporting across clients and countries',
      'Lower cost to run the call center',
    ],
    approach: [
      'Modeled each client help desk process with the teams who ran them',
      'Found the steps every client shared and the differences that actually mattered',
      'Designed 2 to 3 global processes aligned to ITIL incident and problem management',
      'Rolled the standard processes out to the agents and the reporting',
    ],
    services: ['business-process-management', 'business-operations-analysis'],
  },
  {
    slug: 'manufacturing-value-stream-alignment',
    client: 'A global manufacturer',
    industry: 'manufacturing',
    title: 'Three business lines, one value stream',
    metaTitle: 'Value Stream Alignment Case Study: Manufacturing',
    metaDescription:
      'How one value stream across three manufacturing lines cut costs, removed duplicate work and let a global manufacturer switch production fast during COVID.',
    heroLines: ['Three business lines,', 'one value stream.'],
    valueHeadline:
      'Bringing three business lines into one value stream cut costs, removed duplicate work and let the company switch production quickly when COVID required it.',
    image: '/images/photos/hero-manufacturing.jpg',
    imageAlt: 'Workers on a factory assembly line',
    stats: [
      { value: '3', label: 'business lines in one value stream' },
      { value: 'Significant', label: 'shipping cost savings' },
    ],
    challenge: [
      'Medical, shipping container and mobile chip manufacturing each ran as a separate line with its own processes, roles and resources.',
      'That separation meant duplicate work, extra headcount cost and slower changes when the market demanded them.',
    ],
    value: [
      'Saved a significant percentage of shipping costs by using the company’s own shipping materials across all lines',
      'Quicker changeover when the company was required to switch to certain manufacturing during COVID',
      'Faster time to market for changes',
      'Lower headcount costs, with duplicate roles and handoffs removed',
      'Shared resources across the lines instead of three separate sets',
      'Better visibility for leadership across all three lines',
    ],
    approach: [
      'Modeled each business line’s value stream end to end',
      'Identified the shared steps, resources and roles across the three lines',
      'Designed a single value stream that kept what was unique to each line',
      'Aligned roles and handoffs to the new value stream',
    ],
    services: ['business-operations-analysis', 'management-strategic-consulting'],
  },
];

export const caseStudiesPage = {
  meta: {
    title: 'BPM and Enterprise Architecture Case Studies',
    description:
      'Process and enterprise architecture case studies: automation readiness, flight test planning, BPMN standards, underwriting decisions, help desks and value streams.',
  },
  hero: {
    lines: ['Case', 'studies.'],
    intro: 'Real engagements, what we did and the value it delivered: lower costs, faster results and processes that keep working after we leave.',
  },
  note: 'These engagements were led by Alan Goldstein, GlobeArc Corp’s founder, including work completed with previous employers before GlobeArc Corp was founded. Client names are withheld to respect confidentiality.',
  labels: {
    challenge: 'The challenge',
    value: 'The value delivered',
    approach: 'How we did it',
    services: 'Services used',
    more: 'More case studies',
    read: 'Read the case study',
    all: 'All case studies',
    results: 'Results',
  },
};

export const caseStudiesFor = (filter: { service?: string; industry?: string }) =>
  caseStudies.filter(
    (item) =>
      (!filter.service || item.services.includes(filter.service)) &&
      (!filter.industry || item.industry === filter.industry),
  );
