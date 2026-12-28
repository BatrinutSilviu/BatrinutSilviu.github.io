import { getCollection } from 'astro:content';
import { CATEGORIES, HIDDEN_PROJECTS } from '../config';
import { en } from './en';
import { ro } from './ro';

export const TEXTS = { en, ro };
export type Lang = keyof typeof TEXTS;

export const homePath = (lang: Lang) => (lang === 'en' ? '/' : '/ro/');
export const projectPath = (lang: Lang, slug: string) => `${homePath(lang)}work/${slug}/`;

const place = (p: { entry: { data: { category: (typeof CATEGORIES)[number]; order: number } } }) =>
  CATEGORIES.indexOf(p.entry.data.category) * 100 + p.entry.data.order;

/** The published projects in one language, by category and then in order, each with its slug. */
export async function projectsIn(lang: Lang) {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  return all
    .map((entry) => ({ entry, slug: entry.id.slice(lang.length + 1) }))
    .filter((p) => !HIDDEN_PROJECTS.includes(p.slug))
    .sort((a, b) => place(a) - place(b));
}
export type Project = Awaited<ReturnType<typeof projectsIn>>[number];

/** The project pages of one language, each with the project after it (the last one leads back to the first). */
export async function projectPages(lang: Lang) {
  const list = await projectsIn(lang);
  return list.map((project, i) => ({
    params: { slug: project.slug },
    props: { project, next: list[(i + 1) % list.length] },
  }));
}
