/** The site's address. When you buy a domain, change it here and add the domain in GitHub → Settings → Pages. */
export const SITE_URL = 'https://batrinutsilviu.github.io';

export const ME = {
  name: 'Silviu Batrinut',
  email: 'batrinutsilviu@gmail.com',
  github: 'https://github.com/BatrinutSilviu',
  /** In public/: replace the file to publish a new CV. */
  cv: '/Silviu_Batrinut_CV.pdf',
  linkedin: 'https://www.linkedin.com/in/silviu-b%C4%83tr%C3%AEnu%C5%A3-875aa717b/',
};

/** The sections of the work list, in the order the home page shows them. Their names are in src/i18n. */
export const CATEGORIES = ['management', 'platform', 'website', 'product'] as const;

/** Projects that are not published. Use the file name, e.g. ['kidokinetiq', 'kidokinetiq-admin', 'padel-academy']. */
export const HIDDEN_PROJECTS: string[] = ['active-site', 'matchcraft', 'minifootball-stats'];
