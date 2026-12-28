// "Who we help" page. Lead every section with the value the customer gets.

export interface Industry {
  id: string;
  name: string;
  value: string;
  body: string;
  helpWith: string[];
  experience: string[];
  services: string[]; // service slugs
}

export const industries: Industry[] = [
  {
    id: 'life-sciences',
    name: 'Life sciences and pharmaceuticals',
    value: 'Put your automation and AI budget where it will pay off.',
    body: 'Pharmaceutical and life sciences companies are under pressure to automate, but most processes are not documented well enough to automate safely. We help you find the processes that are ready, fix the foundations on the rest, and give leadership a roadmap they can defend.',
    helpWith: [
      'Automation and AI readiness reviews across hundreds of processes',
      'BPMN process models, complete RACI and applications linked to the CMDB',
      'Prioritized automation roadmaps tied to strategic initiatives',
      'Process and application views for mergers, divestitures and integrations',
    ],
    experience: [
      'Automation readiness for a global biopharmaceutical company',
      'Process work with several of the world’s largest pharmaceutical companies',
    ],
    services: ['business-process-management', 'enterprise-architecture', 'business-operations-analysis'],
  },
  {
    id: 'public-sector',
    name: 'Federal and public sector',
    value: 'Deliver more of the mission with the people, assets and budget you already have.',
    body: 'Government organizations rarely get more resources, so the gains have to come from how the work is done. We help you see the whole process, cover every requirement efficiently, and build the skills to keep improving after we leave.',
    helpWith: [
      'Mission process modeling and standardization across units',
      'Better use of limited assets such as aircraft, ranges, equipment and crews',
      'Lean Six Sigma programs and Black Belt training',
      'Capability and application views to guide modernization',
    ],
    experience: [
      'Two award-winning flight test planning projects for a federal flight test organization',
      'Helped build Six Sigma Black Belt training for a federal agency',
    ],
    services: ['business-process-management', 'business-operations-analysis', 'enterprise-architecture'],
  },
  {
    id: 'financial-services',
    name: 'Financial services and insurance',
    value: 'Lower operational risk with processes people can find, follow and keep current.',
    body: 'In regulated, fast-changing businesses, inconsistent processes turn into risk, rework and audit findings. We help you set process standards, connect controls to the risks they manage, and build the in-house capability to keep processes current.',
    helpWith: [
      'Process modeling standards and training programs',
      'Risk and control mapping inside each process',
      'Decision modeling (DMN) for underwriting, coverage and other rules-based decisions',
      'IT operations and incident management processes based on ITIL',
      'Application portfolio rationalization and M&A integration',
    ],
    experience: [
      'BPMN standards and training for a Fortune 500 financial services and insurance company',
      'Underwriting and coverage decisions moved from a spreadsheet to an automated rules engine at a U.S. insurance company',
      'IT operations reengineering at a major U.S. bank that earned a company award',
    ],
    services: ['business-process-management', 'enterprise-architecture', 'management-strategic-consulting'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing and industrial',
    value: 'Lower operating costs and change faster by working as one value stream.',
    body: 'Separate lines, sites and service desks each build their own way of working, and the duplication adds up. We help you find what can be shared, standardize what should be the same, and keep what makes each line unique.',
    helpWith: [
      'Value stream mapping and alignment across business lines',
      'Shared services and help desk standardization',
      'Faster changeovers when demand or regulations shift',
      'Operating model and integration planning for acquisitions',
    ],
    experience: [
      'Three business lines aligned into one value stream for a global manufacturer',
      '24+ help desk processes merged into 2 to 3 for a global facilities services provider',
    ],
    services: ['business-operations-analysis', 'management-strategic-consulting', 'business-process-management'],
  },
];

export interface Role {
  name: string;
  value: string;
  service: string; // service slug
}

export const roles: Role[] = [
  {
    name: 'Process excellence and operations leaders',
    value: 'Processes your teams can find, follow and improve, with fewer handoffs and faster cycle times.',
    service: 'business-process-management',
  },
  {
    name: 'Enterprise architecture and IT leaders',
    value: 'A clear line from capabilities to processes to applications, so rationalization and investment decisions hold up.',
    service: 'enterprise-architecture',
  },
  {
    name: 'Automation and AI leaders',
    value: 'Know which processes are ready before you build, and stop spending on automation that will not last.',
    service: 'business-process-management',
  },
  {
    name: 'Executives leading M&A or transformation',
    value: 'Integrate faster and keep the business running, with a plan built on how work really gets done.',
    service: 'management-strategic-consulting',
  },
];

export const whoWeHelpPage = {
  meta: {
    title: 'Industries: Life Sciences, Federal, Insurance',
    description:
      'Process and enterprise architecture consulting for life sciences, federal and public sector, financial services, insurance and manufacturing organizations.',
  },
  hero: {
    lines: ['Who we', 'help.'],
    intro: 'Organizations that need their processes, systems and people working as one, and want measurable value from it.',
  },
  labels: {
    industries: 'By industry',
    helpWith: 'Where we add value',
    experience: 'Experience',
    caseStudy: 'Case study',
    services: 'Related services',
    roles: 'By role',
    rolesTitle: 'Who usually calls us.',
  },
};
