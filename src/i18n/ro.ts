import type { Texts } from './en';

export const ro: Texts = {
  title: 'Silviu Batrinut, aplicații web pentru afaceri și comunități',
  description: 'Inginer software din Timișoara. Construiesc site-uri, aplicații de programări și de administrare pe care afacerile și comunitățile le folosesc zi de zi.',
  skip: 'Sari la conținut',
  nav: { work: 'Proiecte', services: 'Ce construiesc', about: 'Experiență', contact: 'Contact' },
  hero: {
    badge: 'Inginer software, peste 8 ani',
    title: ['Aplicații web pe care', 'le folosești zi de zi.'],
    hi: 'Salut, sunt',
    text: 'Construiesc site-uri, aplicații de programări și de administrare pentru afaceri și comunități. Duc un proiect de la prima idee până la site-ul publicat și am grijă de el și după aceea.',
    work: 'Vezi proiectele',
    write: 'Scrie-mi',
    cv: 'Descarcă CV-ul',
  },
  work: { title: 'Proiecte alese', open: 'Citește despre proiect' },
  categories: {
    management: { title: 'Aplicații de management', text: 'Aplicații private în care o echipă lucrează zi de zi: calendar, clienți, bani, facturi.' },
    platform: { title: 'Platforme pentru comunități', text: 'Aplicații publice care duc un eveniment de la început la sfârșit: înscrieri, plăți, meciuri, clasamente și discuțiile dintre participanți.' },
    website: { title: 'Site-uri de prezentare', text: 'Site-uri publice care explică ce face o afacere și transformă vizitatorii în clienți.' },
    product: { title: 'Produse personale', text: 'Aici încerc idei noi, de la turnee pentru orice sport la analiza filmărilor de meci.' },
  },
  services: {
    title: 'Orice ai avea în minte, m-aș bucura să te ajut să construiești.',
    text: 'Proiectele de mai sus sunt doar câteva exemple. Al tău poate fi ceva ce nu am mai construit, iar asta îmi place cel mai mult: să învăț cum se lucrează în domeniul tău, să întreb până înțeleg și să caut cea mai simplă soluție care își face bine treaba.',
    items: [
      { title: 'O idee la început de drum', text: 'O schiță sau câteva fraze sunt de ajuns ca să pornim. Restul îl conturăm împreună, pas cu pas.' },
      { title: 'Ceva ce există deja', text: 'Pot îmbunătăți, repara sau continua o aplicație, cu respect pentru munca depusă deja în ea.' },
      { title: 'O muncă ce cere prea mult timp', text: 'Dacă ceva se repetă în fiecare zi, de multe ori un program poate prelua sarcina, fără bătaie de cap.' },
      { title: 'Ceva greu de pus în cuvinte', text: 'Spune-mi ce ai vrea să fie mai ușor. Dacă nu sunt omul potrivit, îți spun cinstit.' },
    ],
  },
  about: {
    title: 'Experiență',
    jobs: [
      { when: '2021 – prezent', role: 'Inginer software', where: 'Lynx Solutions', text: 'Backend pentru o platformă de comenzi de mâncare cu volum mare, conectată la peste 50 de furnizori: API-uri, integrări și performanța bazei de date.' },
      { when: '2024 – 2025', role: 'Inginer software, part-time', where: 'ITailors', text: 'Funcții noi și îmbunătățiri de cod pentru module ERP.' },
      { when: '2018 – 2020', role: 'Inginer software', where: 'Gremini', text: 'Integrări pentru magazine online cu Google, Shopify și Zendesk; module de depozit, financiar și comenzi.' },
      { when: '2017', role: 'Inginer software junior', where: 'Continental', text: 'Software în C# care detectează oameni în datele unei camere termice.' },
    ],
    skillsTitle: 'Tehnologii',
    skills: [
      { name: 'Backend', list: 'PHP, Laravel, Node.js, Express, TypeScript, REST, tRPC' },
      { name: 'Frontend', list: 'React, Next.js, Astro, Tailwind CSS' },
      { name: 'Date', list: 'MySQL, PostgreSQL, SQLite, Redis, Elasticsearch, Prisma' },
      { name: 'Operare', list: 'Docker, Linux, Traefik, Nginx, GitHub Actions, backup, monitorizare' },
    ],
    educationTitle: 'Studii',
    education: [
      { when: '2019 – 2021', what: 'Master, Sisteme informatice aplicate în producție și servicii' },
      { when: '2015 – 2019', what: 'Licență, Automatică și Calculatoare' },
    ],
    school: 'Universitatea Politehnica Timișoara',
    languagesTitle: 'Limbi',
    languages: 'Română (maternă), engleză (C1), germană (A1)',
  },
  contact: { title: 'Ai un proiect în minte?', text: 'Spune-mi în câteva rânduri de ce ai nevoie și cine îl va folosi.' },
  project: { back: 'Toate proiectele', stack: 'Construit cu', links: 'Linkuri', next: 'Următorul proiect' },
  notFound: { title: 'Pagina nu există', text: 'Linkul poate fi vechi sau scris greșit.', home: 'Mergi la prima pagină' },
};
