// All portfolio content lives here. Edit this file to update the site's text.

export const profile = {
  name: 'Karventhan P',
  role: 'Full Stack Engineer',
  currentPosition: 'Software Engineer 2 at Solinas Integrity',
  location: 'Chennai, India',
  headline: 'Full Stack Engineer building production web apps, end to end.',
  summary:
    '5 years shipping React, Next.js and Svelte frontends, React Native mobile apps, Node.js, Java and Python backends, and Azure and DigitalOcean deployments with CI/CD — for state government water utilities and global clients like Veolia and Suez.',
  email: 'karventhanp27042000@gmail.com',
  phone: '+91 6380601442',
  github: 'https://github.com/karventhanp',
  linkedin: 'https://linkedin.com/in/karventhanp',
  resume: '/Karventhan_P_Resume.pdf',
  photo: '/profile-photo.JPG',
};

export const stats = [
  { value: '5 yrs', label: 'Building production web apps' },
  { value: '3+ states', label: 'State government water utilities live on my platform' },
  { value: '60%', label: 'Faster large-dataset map rendering' },
  { value: '100+', label: 'Employees on the MIS system I built' },
];

export const experience = [
  {
    position: 'Software Engineer 2 (Full Stack)',
    company: 'Solinas Integrity Private Limited',
    duration: 'Oct 2024 – Present',
    location: 'Chennai, India',
    points: [
      'Architected and shipped a robotic pipeline inspection platform from 0→1 (React/Next.js + Node.js), live for government water utilities including HMWSSB (Hyderabad), BMWSSB (Bengaluru) and CMWSSB (Chennai), plus Veolia and Suez.',
      'Built inspection and compliance reporting end to end: a Node.js report-generation service and a full report module in Java.',
      'Cut map render time by 60% for large ArcGIS GeoJSON layers with geometry simplification and progressive loading.',
      'Implemented multi-tenant RBAC with Keycloak (OAuth 2.0/OIDC) across 4 isolated municipal client environments.',
      'Built a Svelte website on Azure VMs with GitLab CI/CD to separate environments; led sprints, requirements and code reviews.',
    ],
  },
  {
    position: 'Software Engineer',
    company: 'Grootan Technologies',
    duration: 'Mar 2022 – Oct 2024',
    location: 'Chennai, India',
    points: [
      'Built an internal MIS end to end (Node.js + Next.js) with Jira and Zoho APIs for project tracking, leave and resourcing for 100+ employees.',
      'Built frontend components for the KOBIL enterprise IAM platform: OAuth 2.0 flows and secure token lifecycle.',
      'Re-architected dark mode theming and delivered production frontend modules for IBM.',
      'Received the “Best Quarter” award for delivery execution and velocity.',
    ],
  },
];

export const projects = [
  {
    org: 'Solinas Integrity',
    title: 'Robotic Pipeline Inspection Platform',
    description:
      'Inspection management for robotic pipeline data: interactive ArcGIS maps, inspection videos, and compliance reports, with multi-tenant Keycloak RBAC.',
    result: 'Live for the Hyderabad, Bengaluru and Chennai water utilities, plus Veolia and Suez · 60% faster map rendering',
    tags: ['Next.js', 'Node.js', 'Java', 'ArcGIS', 'Keycloak'],
  },
  {
    org: 'Grootan Technologies',
    title: 'Enterprise MIS Platform',
    description:
      'One place for project tracking, leave management and resourcing, pulling data from Jira and Zoho.',
    result: 'Used by 100+ employees',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Jira API', 'Zoho API'],
  },
  {
    org: 'Solinas Integrity',
    title: 'Svelte Website on Azure',
    description:
      'A complete website in Svelte, deployed on Azure Virtual Machines with GitLab CI/CD pipelines for automatic deploys to separate environments.',
    result: 'Automated multi-environment releases',
    tags: ['Svelte', 'Azure', 'GitLab CI/CD'],
  },
  {
    org: 'Grootan Technologies',
    title: 'KOBIL IAM Frontend',
    description:
      'Frontend components for an enterprise identity and access platform: OAuth 2.0 flows and secure token lifecycle management.',
    result: 'Enterprise-grade auth flows',
    tags: ['React', 'TypeScript', 'OAuth 2.0'],
  },
  {
    org: 'Personal project',
    title: 'Meimai – Tamil-first civic & social app',
    description:
      'People post news and updates for their area, and posts roll up automatically into district and state feeds. You choose what you see by picking an area, with no algorithm deciding for you.',
    result: 'Built solo, end to end · Mobile app, backend, cloud and phone + OTP login',
    tags: ['React Native (Expo)', 'Django', 'PostgreSQL', 'DigitalOcean', 'Cloudflare'],
  },
];

export const skills = [
  {
    group: 'Frontend',
    items: ['React.js', 'Next.js', 'Svelte', 'TypeScript', 'JavaScript (ES6+)', 'React Native (Expo)', 'Redux', 'Zustand', 'Tailwind CSS', 'Angular', 'Vue.js', 'HTML5/CSS3'],
  },
  { group: 'Backend', items: ['Node.js', 'Express', 'Java', 'Python', 'Django', 'REST API design', 'AWS Lambda', 'PostgreSQL', 'MongoDB'] },
  { group: 'Cloud & DevOps', items: ['Microsoft Azure', 'DigitalOcean', 'Cloudflare R2', 'GitLab CI/CD', 'Multi-environment pipelines', 'Git'] },
  {
    group: 'Integrations & Auth',
    items: ['ArcGIS Maps SDK', 'GeoJSON / KML', 'Keycloak', 'OAuth 2.0 / OIDC', 'Phone OTP auth', 'Jira API', 'Zoho API'],
  },
  { group: 'Leadership', items: ['Team management', 'Sprint planning', 'Requirements', 'Code review', 'Agile / Scrum'] },
];

export const education = {
  degree: 'MSc Software Systems',
  institution: 'Kongu Engineering College',
  details: '2017 – 2022 · GPA 8.31',
};

export const award = {
  title: '“Best Quarter” Award',
  org: 'Grootan Technologies',
  details: 'For exceptional delivery execution and velocity',
};
