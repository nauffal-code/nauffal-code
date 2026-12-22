import type { Project, ProjectCategory } from '../types/portfolio';

export type ProjectFilterCategory = 'all' | ProjectCategory;

export function filterProjects(
  projects: Project[],
  options: {
    category?: ProjectFilterCategory;
    stack?: string;
    query?: string;
  },
): Project[] {
  const category = options.category ?? 'all';
  const stack = (options.stack ?? 'All').trim().toLowerCase();
  const query = (options.query ?? '').trim().toLowerCase();

  return projects
    .filter((project) => {
      if (category !== 'all' && project.category !== category) return false;

      if (stack !== 'all' && stack !== '') {
        const matchesStack =
          project.filterTags.some((t) => t.toLowerCase() === stack) ||
          project.stack.some((t) => t.toLowerCase().includes(stack));
        if (!matchesStack) return false;
      }

      if (query !== '') {
        const haystack = [
          project.title,
          project.subtitle,
          project.summary,
          project.ownership,
          ...project.stack,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    })
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function findProjectBySlug(projects: Project[], slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(
  projects: Project[],
  slug: string,
): { prev?: Project; next?: Project } {
  const sorted = [...projects]
    .filter((p) => p.category !== 'sandbox')
    .sort((a, b) => a.sortOrder - b.sortOrder);
  const idx = sorted.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? sorted[idx - 1] : undefined,
    next: idx < sorted.length - 1 ? sorted[idx + 1] : undefined,
  };
}
