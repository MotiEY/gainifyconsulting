// Real "last modified" dates for the sitemap.
// Articles: dateModified (or date) from the frontmatter. Other pages: the last git commit
// that touched the page's content. If the date is not known for sure, none is written.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';

const BLOG_DIR = 'src/content/blog';
const SHARED = ['Header', 'Footer', 'AccessibilityWidget', 'WhatsAppButton', 'MobileStickyBar'];

function git(...args) {
  try {
    return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

// a shallow clone reports the same date for every file, which would be wrong
const hasHistory = git('rev-parse', '--is-shallow-repository') === 'false';
const gitDate = (files) => (hasHistory ? git('log', '-1', '--format=%cs', '--', ...files) : '');

const articles = new Map();
for (const file of readdirSync(BLOG_DIR).filter((f) => f.endsWith('.md'))) {
  const front = readFileSync(`${BLOG_DIR}/${file}`, 'utf8').split(/^---\s*$/m)[1] ?? '';
  const get = (key) => front.match(new RegExp(`^${key}:\\s*"?([^"\\r\\n]+)"?`, 'm'))?.[1].trim();
  if (get('draft') === 'true') continue;
  articles.set(get('slug') ?? file.replace(/\.md$/, ''), (get('dateModified') ?? get('date'))?.slice(0, 10));
}

const homeFiles = () => [
  'src/pages/index.astro',
  ...readdirSync('src/components')
    .filter((f) => !SHARED.includes(f.replace(/\.astro$/, '')))
    .map((f) => `src/components/${f}`),
];

export function lastmodFor(pathname) {
  const path = pathname.replace(/^\/|\/$/g, '');
  if (path.startsWith('blog/')) return articles.get(path.slice('blog/'.length)) || undefined;
  if (path === 'blog') {
    const dates = [gitDate(['src/pages/blog/index.astro']), ...articles.values()].filter(Boolean).sort();
    return dates.at(-1);
  }
  if (path === 'moti') return gitDate(['public/moti/index.html']) || undefined;
  return gitDate(path === '' ? homeFiles() : [`src/pages/${path}.astro`]) || undefined;
}
