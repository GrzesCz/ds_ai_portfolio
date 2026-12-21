import type { ProjectSlug } from '../data/projects';

const root = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
export const url = (path = '') => root + path;
export const projectURL = (slug: ProjectSlug) => url('projects/' + slug + '/');
export const brochureURL = url('projects/flyer-engine/prospekt/');
export const linkedin = 'https://www.linkedin.com/in/grzegorz-czopi%C5%84ski-6878a133a/';
