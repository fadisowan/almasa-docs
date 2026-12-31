// Writes the reference pages from the theme's own twilight.json, so the docs never drift from the editor.
//   node scripts/sync.mjs <path to twilight.json> <path to sectionModes.ts>
// Generated: src/content/docs/docs/sections/*.md, docs/sections.md, docs/settings/*.md, docs/settings.md, src/sidebar.json
import fs from 'node:fs';
import path from 'node:path';

const [twilightPath, modesPath] = process.argv.slice(2);
if (!twilightPath || !modesPath) { console.error('usage: node scripts/sync.mjs twilight.json sectionModes.ts'); process.exit(1); }
const theme = JSON.parse(fs.readFileSync(twilightPath, 'utf8'));
const root = new URL('../', import.meta.url).pathname;
const docs = path.join(root, 'src/content/docs/docs');
const base = '/almasa-docs/docs';

const MODES = { coach: 'تدريب', services: 'خدمات', digital: 'رقمي', physical: 'مادي', perfume: 'عطور' };
const modes = {};
for (const [, q, k, list] of fs.readFileSync(modesPath, 'utf8').matchAll(/^\s+('?)([\w-]+)\1: \[([^\]]+)\],/gm)) modes[k] = [...list.matchAll(/'(\w+)'/g)].map((m) => m[1]);

// One plain line per section: why a merchant would add it. A section missing here still gets its page.
const GROUPS = [
  ['البداية والتعريف', {
    starter: 'صفحة رئيسية كاملة بقسم واحد، تتبدّل أجزاؤها ونصوصها مع نوع المتجر. أسرع طريقة لتبدأ.',
    hero: 'أول ما يراه الزائر: عنوان وصورة أو فيديو وزرّان.',
    marquee: 'عبارات قصيرة تمرّ في شريط، ولكل عبارة أيقونة ورابط إن شئت.',
    'trust-bar': 'بنود قليلة بما يقدّمه متجرك فعلاً، مثل التوصيل أو الخصوصية.',
    feelings: 'رسائل تشبه ما يقوله عملاؤك، مع ردودك عليها.',
    about: 'قصتك أو قصة متجرك بصورة وتوقيع ومؤهلات.',
    trainers: 'أشخاص فريقك بصورهم وأدوارهم.',
    press: 'شعارات الجهات التي ذكرتك.',
    stats: 'أرقام حقيقية تكتبها أنت، تُعدّ عند ظهورها.',
  }],
  ['البيع والعروض', {
    packages: 'باقاتك جنباً إلى جنب، بطاقات أو جدول مقارنة، مع إبراز واحدة منها.',
    courses: 'رف من منتجاتك أو دوراتك، من تصنيفات أو باختيارك.',
    'featured-program': 'برنامج واحد بتفاصيله وصوره وزر الاشتراك.',
    'digital-products': 'بطاقات للملفات التي يحمّلها العميل بعد الدفع.',
    books: 'كتاب مميز بصيغه، وتحته رف لبقية كتبك.',
    membership: 'خطتا اشتراك بمفتاح تبديل، مثل شهري وسنوي.',
    gift: 'منتجات للإهداء مع رسالة جاهزة لكل مناسبة.',
    'category-grid': 'تصنيفات متجرك بصورها.',
    'featured-products': 'مجموعات منتجات في تبويبات، ومعها منتج بارز إن أردت.',
    ranked: 'منتجات مرتّبة بأرقام، مثل الأكثر مبيعاً.',
    'flash-deal': 'منتجات عليها خصم مع عدّاد ينتهي.',
    bundle: 'منتجات تُشترى معاً بزر واحد.',
    'slider-products-with-header': 'شريط منتجات فوق صورة خلفية.',
    'offer-banner': 'رقم كبير أو نسبة خصم، مع كوبون يُنسخ وعدّاد.',
  }],
  ['الإقناع والثقة', {
    stages: 'مراحل عملك أو برنامجك خطوة بعد خطوة، في دائرة أو خط زمني.',
    outcomes: 'ما يخرج به العميل، بأيقونات وشرح قصير.',
    'case-studies': 'أعمال سابقة: التحدي وما نُفّذ والنتيجة.',
    'sample-preview': 'صفحات أو صوت أو فيديو يجرّبه العميل قبل الشراء.',
    stories: 'اقتباسات عملائك بأكثر من شكل للعرض.',
    'ugc-gallery': 'صور عملائك مع أسماء حساباتهم.',
    'shop-look': 'صورة عليها نقاط، وكل نقطة منتج.',
  }],
  ['الخدمات واللقاءات', {
    'service-scope': 'المدن وأوقات العمل ومدة الرد.',
    events: 'لقاءات بمواعيدها وأماكنها، وكل لقاء منتج في متجرك.',
    'quote-request': 'رسالة واتساب جاهزة يكمل العميل بنودها.',
    'price-calc': 'يختار العميل ما يحتاجه فيرى سعراً تقريبياً.',
    'price-list': 'جدول بخدماتك وأسعارها.',
    'shipping-returns': 'مدة التوصيل والتغطية والاستبدال في مكان واحد.',
    boutiques: 'فروعك بعناوينها وساعات عملها وروابط الخريطة.',
  }],
  ['المحتوى والتفاعل', {
    podcast: 'حلقاتك وروابط المنصات، بمشغّل داخل الصفحة.',
    reels: 'مقاطع قصيرة، ومنتج تحت كل مقطع إن أردت.',
    journal: 'أحدث مقالات مدونتك. لا يظهر للزائر ما دامت المدونة فارغة.',
    'lead-magnet': 'هدية مجانية: منتج رقمي بسعر صفر أو رابط نموذج.',
    'program-finder': 'أسئلة قصيرة تنتهي بمنتج مقترح.',
    faq: 'أسئلة وأجوبة مع زر تواصل.',
    'final-cta': 'عنوان ختامي وزر، آخر ما يراه الزائر.',
  }],
  ['أقسام صفحة المنتج', {
    'product-facts': 'حقائق قصيرة عن المنتج، مثل المدة والمستوى.',
    'product-steps': 'وحدات المنهج، وتحت كل وحدة دروسها.',
    'product-audience': 'لمن يناسب المنتج، ولمن قد لا يناسب.',
    'product-scent': 'نوتات العطر: المقدمة والقلب والقاعدة.',
    'product-guarantee': 'ضمانك في سطر واضح.',
    'whats-included': 'كل ما يحصل عليه العميل داخل المنتج.',
    'digital-specs': 'ما يعمل معه الملف، وما يحتاجه، وآخر تحديث.',
    'materials-care': 'الخامات ورموز العناية وبلد الصنع.',
    'size-guide': 'جدول المقاسات وطريقة القياس.',
    'event-details': 'تاريخ اللقاء ووقته ومكانه، مع إضافته إلى التقويم.',
  }],
  ['صور وروابط', {
    'enhanced-slider': 'شرائح بعرض الصفحة، صورة أو فيديو صامت.',
    'photos-slider-with-text': 'بطاقات متجاورة بصورة وعنوان وزر.',
    'enhanced-square-banners': 'صور متجاورة، وكل صورة رابط.',
    'main-links': 'روابط بأيقونات أو صور، أو تصنيفات متجرك.',
    brands: 'شعارات الماركات في متجرك.',
    shelves: 'رفوف تتّسع تحت المؤشر أو باللمس فتكشف وصفها.',
  }],
];

const ar = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v.ar ?? '' : v ?? '');
const clean = (v) => String(ar(v)).replace(/<[^>]+>/g, ' ').replace(/[{}<>|]/g, (c) => ({ '{': '&#123;', '}': '&#125;', '<': '&lt;', '>': '&gt;', '|': '&#124;' })[c]).replace(/\s+/g, ' ').trim();
const KIND = { text: 'نص', textarea: 'نص طويل', image: 'صورة', color: 'لون', url: 'رابط', icon: 'أيقونة', integer: 'رقم', number: 'رقم', 'variable-list': 'رابط' };

function values(f) {
  if (f.type === 'boolean') return f.value ? 'مفتاح، **مشغّل**' : 'مفتاح، **مطفأ**';
  if (f.type === 'collection') return 'قائمة تضيف بنودها';
  if (f.format === 'dropdown-list') {
    const options = (f.options ?? []).filter((o) => clean(o.label));
    if (f.source && f.source !== 'Manual') return 'تختار من متجرك';
    const chosen = new Set((f.selected ?? []).map((o) => o.value));
    return options.map((o) => (chosen.has(o.value) ? `**${clean(o.label)}**` : clean(o.label))).join(' · ') || 'تختار من القائمة';
  }
  if (f.type === 'number') return `رقم${f.value !== undefined && f.value !== '' && f.value !== null ? `، **${f.value}**` : ''}`;
  return KIND[f.format] ?? 'نص';
}
function rows(fields) {
  const out = [];
  for (const f of fields) {
    const label = clean(f.label).replace(/^↳\s*/, '');
    if (!label || f.type === 'static') continue;
    out.push(`| ${clean(f.label).startsWith('↳') ? '↳ ' : ''}${label} | ${values(f)} | ${clean(f.description)} |`);
    if (f.type === 'collection') for (const s of f.fields ?? []) if (clean(s.label) && s.type !== 'static') out.push(`| ↳ ${clean(s.label).replace(/^↳\s*/, '')} | ${values(s)} | ${clean(s.description)} |`);
  }
  return out;
}
const table = (fields) => { const r = rows(fields); return r.length ? `| الخيار | القيم | شرح |\n|---|---|---|\n${r.join('\n')}\n` : ''; };
function split(fields) {
  const groups = [{ title: '', fields: [] }];
  for (const f of fields) {
    if (f.type === 'static' && f.format === 'title') groups.push({ title: clean(f.label || f.value), fields: [] });
    else groups.at(-1).fields.push(f);
  }
  return groups;
}
const front = (title, description) => `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\neditUrl: false\n---\n\n`;
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(docs, file)), { recursive: true }); fs.writeFileSync(path.join(docs, file), text); };
const digits = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

for (const dir of ['sections', 'settings']) fs.rmSync(path.join(docs, dir), { recursive: true, force: true });

// ---- Sections
const byKey = new Map(theme.components.map((c) => [c.path.split('.')[1], c]));
const known = new Set(GROUPS.flatMap(([, m]) => Object.keys(m)));
const missing = [...byKey.keys()].filter((k) => !known.has(k));
if (missing.length) GROUPS.push(['أقسام أخرى', Object.fromEntries(missing.map((k) => [k, '']))]);
for (const k of known) if (!byKey.has(k)) console.warn('وصف لقسم غير موجود في الثيم:', k);

const LAYOUT = 'تخطيط القسم';
const layoutOf = (c) => split(c.fields).find((g) => g.title === LAYOUT)?.fields ?? [];
const count = new Map();
for (const c of theme.components) for (const f of layoutOf(c)) count.set(f.id, (count.get(f.id) ?? 0) + 1);
const shared = new Set([...count].filter(([, n]) => n >= 25).map(([id]) => id));

let index = front('كل الأقسام', `أقسام ثيم ألماسة الـ${digits(byKey.size)}، ولمن يناسب كل قسم.`)
  + `في ألماسة ${digits(byKey.size)} قسماً تضيفها من محرّر الثيم وترتّبها كما تريد. كل قسم متاح في كل الأنماط، وبعضها صُمّم لأنماط بعينها.\n\n`
  + `- اسم القسم في المحرّر ينتهي بأنماطه، مثل «دليل المقاسات · مادي». و«عام» تعني كل الأنماط.\n- القسم الفارغ لا يظهر لعملائك.\n- المسافات والخلفية والعرض خيارات مشتركة، تجدها في [الخيارات المشتركة](${base}/shared/).\n\n`;
const sidebarSections = [{ label: 'كل الأقسام', slug: 'docs/sections' }, { label: 'الخيارات المشتركة', slug: 'docs/shared' }];
for (const [group, entries] of GROUPS) {
  const items = [];
  index += `## ${group}\n\n| القسم | لماذا تستخدمه | يناسب |\n|---|---|---|\n`;
  for (const [key, why] of Object.entries(entries)) {
    const c = byKey.get(key);
    if (!c) continue;
    const name = clean(c.title).split(' · ')[0];
    const suits = modes[key] ? modes[key].map((m) => MODES[m]).join('، ') : 'كل الأنماط';
    index += `| [${name}](${base}/sections/${key}/) | ${why} | ${suits} |\n`;
    let page = front(name, why || name) + (why ? `${why}\n\n` : '') + `**يناسب:** ${suits}\n\n`;
    if (fs.existsSync(path.join(root, `src/assets/sections/${key}.webp`))) page += `![معاينة قسم ${name}](../../../../assets/sections/${key}.webp)\n\n`;
    page += 'القيمة بالخط العريض هي الافتراضية.\n\n';
    for (const g of split(c.fields)) {
      const own = g.title === LAYOUT ? g.fields.filter((f) => !shared.has(f.id)) : g.fields;
      const t = table(own);
      if (t) page += `## ${g.title === LAYOUT ? 'تخطيط خاص بهذا القسم' : g.title || 'الخيارات'}\n\n${t}\n`;
    }
    if (layoutOf(c).length) page += `ومعها [الخيارات المشتركة](${base}/shared/) لكل الأقسام: المسافات والخلفية والعرض والمحاذاة.\n`;
    write(`sections/${key}.md`, page);
    items.push({ label: name, slug: `docs/sections/${key}` });
  }
  index += '\n';
  sidebarSections.push({ label: group, collapsed: true, items });
}
write('sections.md', index);
const sample = theme.components.map(layoutOf).sort((a, b) => b.filter((f) => shared.has(f.id)).length - a.filter((f) => shared.has(f.id)).length)[0].filter((f) => shared.has(f.id));
write('shared.md', front('الخيارات المشتركة', 'خيارات التخطيط التي تتكرر في أغلب أقسام ألماسة.')
  + `أغلب الأقسام فيها مجموعة «${LAYOUT}» بهذه الخيارات. كلها على «حسب الثيم» افتراضياً، فلا يتغيّر شيء حتى تختار. وقد يغيب بعضها عن قسم لا يحتاجه.\n\n${table(sample)}`);

// ---- Settings: a title that starts with an Arabic number opens a page, any other is a heading in it
const pages = [];
for (const g of split(theme.settings)) {
  const m = g.title.match(/^([٠-٩]+) · ([^—]+)(?:— (.+))?$/);
  if (m) pages.push({ n: m[1], name: m[2].trim(), about: (m[3] ?? '').trim(), parts: [{ title: '', fields: g.fields }] });
  else if (pages.length) pages.at(-1).parts.push(g);
  else if (rows(g.fields).length) pages.unshift({ n: '٠', name: 'إعدادات سلة المشتركة', about: 'خيارات عامة من سلة', parts: [g] });
}
let settings = front('الإعدادات العامة', `مجموعات إعدادات ثيم ألماسة، وما تتحكم به كل مجموعة.`)
  + 'الإعدادات العامة تسري على المتجر كله. تجدها في محرّر الثيم تحت «خيارات التصميم»، مرتّبة بالأرقام نفسها هنا. أغلب الأشكال على «حسب نوع المتجر» حتى تختار غيرها.\n\n| المجموعة | ماذا فيها |\n|---|---|\n';
const sidebarSettings = [{ label: 'كل المجموعات', slug: 'docs/settings' }];
pages.forEach((p, i) => {
  const slug = `group-${String(i + 1).padStart(2, '0')}`;
  const title = p.n === '٠' ? p.name : `${p.n} · ${p.name}`;
  settings += `| [${title}](${base}/settings/${slug}/) | ${p.about || p.name} |\n`;
  let page = front(title, p.about || p.name) + `${p.about ? `${p.about}. ` : ''}القيمة بالخط العريض هي الافتراضية.\n\n`;
  for (const part of p.parts) { const t = table(part.fields); if (t) page += (part.title ? `## ${part.title}\n\n` : '') + `${t}\n`; }
  write(`settings/${slug}.md`, page);
  sidebarSettings.push({ label: title, slug: `docs/settings/${slug}` });
});
write('settings.md', settings);
fs.writeFileSync(path.join(root, 'src/sidebar.json'), JSON.stringify({ sections: sidebarSections, settings: sidebarSettings }, null, 1));
console.log(`${byKey.size} قسماً، ${pages.length} مجموعة إعدادات، ${shared.size} خياراً مشتركاً`, missing.length ? `بلا وصف: ${missing}` : '');
