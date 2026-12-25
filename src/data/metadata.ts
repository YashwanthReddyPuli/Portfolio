import { FEATURED_PROJECTS } from './projects.ts';
import { PROFILE } from './profile.ts';

export const origin = 'https://yashwanthreddypuli.vercel.app';
export const routes = ['/', '/resume', ...FEATURED_PROJECTS.flatMap(p => p.caseStudyRoute ?? [])];

export function metadata(path: string) {
  const route = path.replace(/\/+$/, '') || '/';
  const project = FEATURED_PROJECTS.find(p => p.caseStudyRoute === route);
  const resume = route === '/resume';
  const name = project?.title ?? (resume ? 'Resume' : '');
  return {
    title: name ? `${name} — ${PROFILE.shortName}` : `${PROFILE.shortName} — ${PROFILE.designation}`,
    description: project?.shortDescription ?? (resume
      ? PROFILE.resumeSummary.split('. ')[0] + '.'
      : 'Explore Yashwanth Reddy’s machine learning projects in computer vision, multimodal learning and LLM systems, including TapEye and SentinelCache.'),
    url: origin + (routes.includes(route) ? route : '/'),
  };
}
