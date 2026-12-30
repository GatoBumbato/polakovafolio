import { allViews } from '@/app/routes';
import { absolute, urlOf } from './facts';

/** Crawlers that read the web for AI assistants. The first rule lets them in already; by name it cannot be missed. */
const AI_CRAWLERS = ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'];

export const robots = () => `# Everyone may read everything.
User-agent: *
Allow: /

# AI assistants too. There is a summary for them: ${absolute('/llms.txt')}
${AI_CRAWLERS.map((name) => `User-agent: ${name}`).join('\n')}
Allow: /

Sitemap: ${absolute('/sitemap.xml')}
`;

export const sitemap = (date: string) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allViews.map((view) => `  <url><loc>${urlOf(view)}</loc><lastmod>${date}</lastmod></url>`).join('\n')}
</urlset>
`;
