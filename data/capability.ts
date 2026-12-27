// Capability Statement page (/capability-statement) and its one-page PDF.
// Use only confirmed facts here. Past performance is the founder's experience, much of it from roles before GlobeArc Corp.
import { founder, procurement, site } from '@/data/site';

export const capability = {
  meta: {
    title: 'Capability Statement: Process and EA Consulting',
    description:
      'GlobeArc Corp capability statement for public sector buyers and prime contractors: NAICS and NIGP codes, eVA IDs, core competencies and past performance.',
  },
  hero: {
    lines: ['Capability', 'statement.'],
    intro:
      'For contracting officers, procurement teams and prime contractors. GlobeArc Corp helps organizations model how their work runs today, connect it to the systems and people behind it, and improve it, so modernization, automation and consolidation decisions rest on facts.',
  },
  pdf: {
    label: 'Download the one-page PDF',
    href: '/downloads/capability-statement/GlobeArc-Corp-Capability-Statement.pdf',
  },
  overview: {
    title: 'Company overview',
    body: 'GlobeArc Corp is a Virginia small business providing business process management, process modeling, enterprise architecture and operations analysis consulting. Founder Alan Goldstein brings about 25 years of process improvement and enterprise architecture work across federal, financial services, life sciences and manufacturing organizations. We work alongside your staff, build on the information you already have, and leave your team able to keep the work going.',
  },
  competencies: [
    {
      title: 'Business process management and process modeling',
      body: 'BPMN process models that connect each process to its applications, data, roles and controls. Process discovery, improvement and standardization across units.',
    },
    {
      title: 'Automation and AI readiness',
      body: 'Readiness reviews that show which processes are ready to automate, which need fixes first, and a prioritized roadmap leadership can defend.',
    },
    {
      title: 'Enterprise architecture',
      body: 'Business capability mapping, application portfolio rationalization, and architecture views for modernization, mergers and consolidation.',
    },
    {
      title: 'Operations analysis',
      body: 'Value streams, process heatmaps, RACI models and opportunity sizing. Consolidating duplicate processes across teams, regions and business units.',
    },
    {
      title: 'IT service management processes',
      body: 'ITIL incident, problem and service desk process design and consolidation, including standard processes across multiple customers or units.',
    },
    {
      title: 'Lean Six Sigma and training',
      body: 'Continuous improvement programs, Six Sigma Black Belt training and BPMN modeling standards, built so your organization can run them internally.',
    },
  ],
  differentiators: [
    'Process models connected to applications, data and stakeholders, not just diagrams, so the impact of a change is visible before it is made',
    'Fixed-price starter engagements with defined deliverables, plus time-and-materials and subcontract options',
    'Experience across federal, financial services, life sciences, manufacturing and IT service organizations',
    'Hands-on work with the people who run each process, with knowledge transfer built in',
  ],
  pastPerformanceNote:
    'Experience of GlobeArc Corp’s founder, including work delivered in earlier roles before GlobeArc Corp was formed.',
  pastPerformance: [
    {
      client: 'U.S. Navy, Naval Air Warfare Center Aircraft Division (NAWCAD)',
      work: 'Led two enterprise implementation projects to improve flight test planning processes. Units fit more test flights into each cycle and covered every test requirement with the aircraft, ranges and crews they had. Both projects received the NAWCAD Commander’s Team Award.',
    },
    {
      client: 'Transportation Security Administration (TSA)',
      work: 'As Master Black Belt consultant, helped build the agency’s Six Sigma Black Belt training program.',
    },
    {
      client: 'Global biopharmaceutical company',
      work: 'Automation readiness review of more than 250 processes. Found the 10 ready to automate first and the fixes the rest needed, avoiding costly builds on processes that were not ready.',
    },
    {
      client: 'Fortune 500 financial services and insurance company',
      work: 'BPMN modeling standards and training for about 80 people in the first phase. Processes became consistent and easy to find, and the training moved to an internal program.',
    },
    {
      client: 'Global facilities services provider',
      work: 'Consolidated 24+ client-specific help desk processes into 2 to 3 global processes, speeding incident resolution and lowering the cost of running the call center.',
    },
  ],
  companyData: [
    { label: 'Legal name', value: 'GlobeArc Corp.' },
    { label: 'Entity', value: 'Virginia corporation, small business' },
    { label: 'Founded', value: '2025' },
    { label: 'eVA Vendor Customer Code', value: procurement.eva.vendorId },
    { label: 'eVA VLIN', value: procurement.eva.vlin },
    { label: 'Virginia SWaM', value: 'Small and Micro, application in review' },
    { label: 'E-Verify', value: 'Enrolled' },
  ],
  naics: [
    { code: '541611', name: 'Administrative Management and General Management Consulting Services' },
    { code: '611430', name: 'Professional and Management Development Training' },
  ],
  nigp: [
    { code: '918-75', name: 'Management Consulting' },
    { code: '918-88', name: 'Quality Assurance and Control Consulting' },
    { code: '918-38', name: 'Education and Training Consulting' },
    { code: '918-12', name: 'Analytical Studies and Surveys Consulting' },
  ],
  contracting: {
    title: 'Ways to work together',
    items: [
      'Prime contracts and fixed-price task orders',
      'Subcontracting and teaming with prime contractors',
      'Fixed-price starter engagements of 3 to 4 weeks',
      'Remote across the US, with on-site work in Richmond and across Virginia',
    ],
  },
  contact: {
    title: 'Point of contact',
    name: founder.name,
    role: 'President and Founder',
    email: 'alan@globearccorp.com',
    phone: site.phone,
    website: 'www.globearccorp.com',
  },
  labels: {
    competencies: 'Core competencies',
    differentiators: 'What sets us apart',
    pastPerformance: 'Past performance',
    companyData: 'Company data',
    naics: 'NAICS codes',
    nigp: 'NIGP codes',
  },
};
