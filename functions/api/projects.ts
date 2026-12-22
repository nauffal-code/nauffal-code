import { PROJECTS } from '../../src/data/portfolio';
import { filterProjects, type ProjectFilterCategory } from '../../src/utils/portfolioFilters';
import { jsonResponse, methodNotAllowed, type PagesContext } from '../_lib/http';

export function onRequestGet({ request }: PagesContext): Response {
  const url = new URL(request.url);
  const rawCat = url.searchParams.get('category') || 'all';
  const validCategories: ProjectFilterCategory[] = ['all', 'flagship', 'invitation', 'sandbox'];
  const category: ProjectFilterCategory = validCategories.includes(rawCat as ProjectFilterCategory)
    ? (rawCat as ProjectFilterCategory)
    : 'all';
  const stack = (url.searchParams.get('stack') || 'All').slice(0, 40);
  const query = (url.searchParams.get('q') || '').slice(0, 100);

  const results = filterProjects(PROJECTS, { category, stack, query });
  return jsonResponse({ projects: results, total: results.length }, 200);
}

export function onRequest(): Response {
  return methodNotAllowed('GET');
}
