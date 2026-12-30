export const en = {
  title: 'Silviu Batrinut, web apps for businesses and communities',
  description: 'Software engineer in Timișoara, Romania. I build websites, booking and management apps that businesses and communities use every day.',
  skip: 'Skip to content',
  nav: { work: 'Work', services: 'What I build', about: 'Experience', contact: 'Contact' },
  hero: {
    badge: 'Software engineer, 8+ years',
    /** The headline's two lines: the first in black, the second in grey. */
    title: ['Web apps that people', 'use every day.'],
    hi: 'Hi, I’m',
    text: 'I build websites, booking and management apps for businesses and communities. I take a project from the first idea to a live site, and I keep it running afterwards.',
    work: 'See my work',
    write: 'Write to me',
    cv: 'Download CV',
  },
  work: { title: 'Selected work', open: 'Read about the project' },
  categories: {
    management: { title: 'Management apps', text: 'Private apps a team works in every day: calendar, clients, money, invoices.' },
    platform: { title: 'Community platforms', text: 'Public apps that carry an event from start to finish: sign-ups, payments, matches, rankings and the chat between players.' },
    website: { title: 'Presentation websites', text: 'Public sites that explain what a business does and turn visitors into clients.' },
    product: { title: 'Personal products', text: 'Where I try out new ideas, from tournaments for any sport to match video analysis.' },
  },
  services: {
    title: 'Whatever you have in mind, I’d be glad to help build it.',
    text: 'The projects above are only a few examples. Yours may be something I’ve never built before, and that’s the part I enjoy most: learning how your work is done, asking until I understand it, and looking for the simplest solution that does the job well.',
    items: [
      { title: 'An idea at the beginning', text: 'A sketch or a few sentences are enough to start. We shape the rest together, step by step.' },
      { title: 'Something that already exists', text: 'I can improve, repair or continue an application, with respect for the work already put into it.' },
      { title: 'Work that takes too much time', text: 'If a task repeats every day, there is often a way for software to take it over quietly.' },
      { title: 'Something hard to put into words', text: 'Tell me what you’d like to be easier. If I’m not the right person for it, I’ll say so honestly.' },
    ],
  },
  about: {
    title: 'Experience',
    jobs: [
      { when: '2021 – present', role: 'Software Engineer', where: 'Lynx Solutions', text: 'Backend for a high-volume food-ordering platform connected to more than 50 providers: APIs, integrations and database performance.' },
      { when: '2024 – 2025', role: 'Software Engineer, part-time', where: 'ITailors', text: 'New features and code improvements for ERP modules.' },
      { when: '2018 – 2020', role: 'Software Engineer', where: 'Gremini', text: 'E-commerce integrations with Google, Shopify and Zendesk; warehouse, finance and ordering modules.' },
      { when: '2017', role: 'Junior Software Engineer', where: 'Continental', text: 'C# software that detects people in thermal-camera data.' },
    ],
    skillsTitle: 'Technologies',
    skills: [
      { name: 'Backend', list: 'PHP, Laravel, Node.js, Express, TypeScript, REST, tRPC' },
      { name: 'Frontend', list: 'React, Next.js, Astro, Tailwind CSS' },
      { name: 'Data', list: 'MySQL, PostgreSQL, SQLite, Redis, Elasticsearch, Prisma' },
      { name: 'Running it', list: 'Docker, Linux, Traefik, Nginx, GitHub Actions, backups, monitoring' },
    ],
    educationTitle: 'Education',
    education: [
      { when: '2019 – 2021', what: 'MSc, Information Systems Applied in Production and Services' },
      { when: '2015 – 2019', what: 'BSc, Automation and Computer Science' },
    ],
    school: 'Politehnica University of Timișoara',
    languagesTitle: 'Languages',
    languages: 'Romanian (native), English (C1), German (A1)',
  },
  contact: { title: 'Have a project in mind?', text: 'Tell me in a few lines what you need and who will use it.' },
  project: { back: 'All work', stack: 'Built with', links: 'Links', next: 'Next project' },
  notFound: { title: 'This page doesn’t exist', text: 'The link may be old or mistyped.', home: 'Go to the home page' },
};
export type Texts = typeof en;
