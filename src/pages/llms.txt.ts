import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config';

const SITE_URL = 'https://motisadot.com';

// Only facts that already appear on the site. No phone number.
export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  const text = `# מוטי שדות (Moti Sadot)

> ליווי עסקי לבעלי עסקים והנהלות, עם דף ייעודי לעסקים יצרניים. עבודה על המספרים, התהליכים והאנשים, על בסיס 26 שנה בניהול מערכות מורכבות.

שפת האתר: עברית. העבודה היא בגישת 7BRICKS, שפיתחה אפי גיא. הגישה מסתכלת על העסק כמערכת שלמה: שיווק, מכירות, תפעול, אנשים, פיננסים, ניהול ומנהיגות, וצמיחה.

## תחומי ליווי

- [ליווי עסקי לעסקים יצרניים](${SITE_URL}/production/): רווחיות, תפעול וצמיחה, דרך המספרים. רווחיות ותכנון, תפעול, מלאי ורכש, וטכנולוגיה ו־AI.
- [ליווי הנהלות בהטמעת AI](${SITE_URL}/ai/): בדיקת מוכנות ארגונית, תעדוף ומדידה.

## איך מתחילים

1. שיחת התאמה של 15 דקות, ללא עלות. השיחה בודקת התאמה ואינה מחליפה ייעוץ.
2. דיאגנוסטיקה ומיפוי, כשעתיים, אחד על אחד.
3. תכנית עבודה מעשית בכתב. בהתאם לצורך אפשר להמשיך לליווי ביישום.

## מאמרים

${posts.map((p) => `- [${p.data.title}](${SITE_URL}/blog/${p.data.slug ?? p.id}/): ${p.data.description}`).join('\n')}

## קשר

- [אתר](${SITE_URL}/)
- [קביעת שיחת התאמה](${SITE.calUrl})
- [LinkedIn](${SITE.linkedin})
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
