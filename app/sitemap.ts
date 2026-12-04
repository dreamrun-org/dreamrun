import type { MetadataRoute } from 'next';
import { stacks } from '@/lib/stacks';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const pages: Array<{ path: string; priority: number }> = [
  { path: '', priority: 1 },
  { path: '/stacks', priority: 0.9 },
  { path: '/bibliotheken', priority: 0.8 },
  { path: '/downloads', priority: 0.9 },
  { path: '/hardware-check', priority: 0.8 },
  { path: '/werkstatt', priority: 0.6 },
  { path: '/community', priority: 0.5 },
  { path: '/einreichen', priority: 0.5 },
  { path: '/impressum', priority: 0.2 },
  { path: '/nutzungsbedingungen', priority: 0.2 },
  { path: '/datenschutz', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    ...pages.map((page) => ({
      url: `${SITE_URL}${page.path}/`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: page.priority,
    })),
    ...stacks.map((stack) => ({
      url: `${SITE_URL}/stacks/${stack.name}/`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];
}
