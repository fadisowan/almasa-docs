// Checks the built site after `npm run build`:
//  1. every expected page exists, and every internal link, anchor and picture points to something in dist/
//  2. every setting, section and field of the theme is on its page, explained, with its values
//  3. the stored copy of the theme's fields (src/data/theme.json) is the theme's own, when twilight.json is at hand
import fs from 'node:fs';
import path from 'node:path';
import { COMMON, FIELDS, SECTIONS } from '../src/data/explain-sections.mjs';
import { GROUPS, SETTINGS } from '../src/data/explain-settings.mjs';

const root = new URL('../', import.meta.url).pathname;
const dist = path.join(root, 'dist/');
const base = '/almasa-docs/';
const theme = JSON.parse(fs.readFileSync(path.join(root, 'src/data/theme.json'), 'utf8'));
const problems = [];

// ---- 1. pages, links, pictures
const pages = [
  '', ...['start', 'styles', 'settings', 'sections', 'shared', 'options', 'faq', 'changelog'].map((p) => `docs/${p}/`),
  ...['home', 'header', 'footer', 'colors', 'dark', 'languages', 'whatsapp', 'cards', 'images', 'troubleshooting'].map((p) => `docs/guide/${p}/`),
  ...['product', 'category', 'cart', 'blog', 'account'].map((p) => `docs/pages/${p}/`),
  ...theme.sections.map((s) => `docs/sections/${s.key}/`), ...theme.groups.map((g) => `docs/settings/${g.slug}/`),
];
const read = (page) => { const f = path.join(dist, page, 'index.html'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; };
for (const page of pages) if (!read(page)) problems.push(`صفحة ناقصة: ${page || '/'}`);

const htmlFiles = fs.readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const ids = new Map();
const idsOf = (file) => { if (!ids.has(file)) ids.set(file, new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(file); };
for (const name of htmlFiles) {
  const html = fs.readFileSync(path.join(dist, name), 'utf8');
  for (const [, url, , hash] of html.matchAll(/(?:href|src)="([^"#?]*)(\?[^"#]*)?(?:#([^"]+))?"/g)) {
    if (url && !url.startsWith(base)) continue;
    const target = url ? path.join(dist, decodeURI(url.slice(base.length))) : path.join(dist, name);
    const file = fs.existsSync(target) && fs.statSync(target).isDirectory() ? path.join(target, 'index.html') : target;
    if (!fs.existsSync(file)) problems.push(`رابط مكسور في ${name}: ${url}`);
    else if (hash && file.endsWith('.html') && !idsOf(file).has(decodeURIComponent(hash))) problems.push(`موضع غير موجود في ${name}: ${url}#${hash}`);
  }
  if (/bloomia/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' '))) problems.push(`اسم داخلي ظاهر في ${name}`);
}

// ---- 2. every option is there and says what it does
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const squash = (s) => s.replace(/\s+/g, ' ').trim();
const noteOf = (scope, id) => (scope === 'set' ? SETTINGS[id] : FIELDS[scope]?.[id] ?? COMMON[id]);
let settings = 0, fields = 0;
function check(list, scope, html, words, where) {
  for (const f of list) {
    scope === 'set' ? settings++ : fields++;
    const own = noteOf(scope, f.id), common = scope === 'set' ? undefined : COMMON[f.id];
    const said = [own, common].some((n) => typeof n === 'string' ? n.trim() : n?.what) || f.help;
    if (!said) problems.push(`بلا شرح: ${where} ← ${f.label} (${f.id})`);
    if (!html.includes(`data-field="${scope}:${f.id}"`) || !words.includes(squash(f.label))) problems.push(`غير مذكور في صفحته: ${where} ← ${f.label} (${f.id})`);
    for (const o of f.options ?? []) if (!words.includes(squash(o.label))) problems.push(`قيمة غير مذكورة: ${where} ← ${f.label} ← ${o.label}`);
    if (f.fields) check(f.fields, scope, html, words, `${where} ← ${f.label}`);
  }
}
for (const g of theme.groups) {
  const html = read(`docs/settings/${g.slug}/`);
  if (!GROUPS[Number(g.slug.slice(-2))]) problems.push(`مجموعة بلا مقدمة: ${g.title}`);
  check(g.parts.flatMap((p) => p.fields), 'set', html, text(html), g.title);
}
const sharedHtml = read('docs/shared/');
check(theme.shared, 'shared', sharedHtml, text(sharedHtml), 'الخيارات المشتركة');
const sharedIds = new Set(theme.shared.map((f) => f.id));
for (const s of theme.sections) {
  const html = read(`docs/sections/${s.key}/`);
  if (!SECTIONS[s.key]?.when) problems.push(`قسم بلا شرح: ${s.name}`);
  check(s.parts.flatMap((p) => p.fields), s.key, html, text(html), s.name);
  for (const id of s.shared) { fields++; if (!sharedIds.has(id) || !html.includes(`/docs/shared/#o-${id}"`)) problems.push(`خيار مشترك غير مذكور: ${s.name} ← ${id}`); }
}

// ---- 3. nothing in the theme is missing from the stored copy
const twilight = process.env.TWILIGHT_JSON ?? path.join(root, '../../twilight.json');
let compared = false;
if (fs.existsSync(twilight)) {
  compared = true;
  const real = JSON.parse(fs.readFileSync(twilight, 'utf8'));
  const stored = new Set(theme.groups.flatMap((g) => g.parts.flatMap((p) => p.fields.map((f) => f.id))));
  for (const f of real.settings) if (f.type !== 'static' && !stored.has(f.id)) problems.push(`إعداد في الثيم بلا توثيق: ${f.id}`);
  for (const c of real.components) {
    const key = c.path.split('.')[1], s = theme.sections.find((x) => x.key === key);
    if (!s) { problems.push(`قسم في الثيم بلا توثيق: ${key}`); continue; }
    const has = new Map([...s.parts.flatMap((p) => p.fields), ...s.shared.map((id) => theme.shared.find((f) => f.id === id))].map((f) => [f.id, f]));
    for (const f of c.fields) {
      if (f.type === 'static') continue;
      if (!has.has(f.id)) problems.push(`حقل في الثيم بلا توثيق: ${key} ← ${f.id}`);
      for (const sub of f.fields ?? []) if (sub.type !== 'static' && !has.get(f.id)?.fields?.some((x) => x.id === sub.id)) problems.push(`حقل في الثيم بلا توثيق: ${key} ← ${sub.id}`);
    }
  }
}

if (problems.length) { console.error(problems.join('\n')); console.error(`المشاكل: ${problems.length}`); process.exit(1); }
console.log(`البناء سليم: ${pages.length} صفحة متوقعة، و${htmlFiles.length} ملف HTML بلا روابط أو مواضع مكسورة.`);
console.log(`التغطية كاملة: ${settings} إعداداً (مع حقول بنودها)، و${theme.sections.length} قسماً، و${fields} حقلاً، كلها مذكورة ومشروحة.${compared ? ' ومطابقة لملف الثيم.' : ''}`);
