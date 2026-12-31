// Writes the reference pages from the theme's own twilight.json, so the docs never drift from the editor.
//   node scripts/sync.mjs <path to twilight.json> <path to sectionModes.ts>
// Generated: src/data/theme.json (every setting, section and field, read by the pages and by validate-build.mjs),
//            docs/sections/*.mdx, docs/sections.mdx, docs/settings/*.mdx, docs/settings.mdx, docs/shared.mdx, src/sidebar.json
// The words that explain a field are written by hand in src/data/explain-*.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { SECTIONS } from '../src/data/explain-sections.mjs';
import { GROUPS as GROUP_NOTES } from '../src/data/explain-settings.mjs';

const [twilightPath, modesPath] = process.argv.slice(2);
if (!twilightPath || !modesPath) { console.error('usage: node scripts/sync.mjs twilight.json sectionModes.ts'); process.exit(1); }
const theme = JSON.parse(fs.readFileSync(twilightPath, 'utf8'));
const root = new URL('../', import.meta.url).pathname;
const docs = path.join(root, 'src/content/docs/docs');
const base = '/almasa-docs/docs';

const ALL = ['coach', 'services', 'digital', 'physical', 'perfume'];
const modes = {};
for (const [, q, k, list] of fs.readFileSync(modesPath, 'utf8').matchAll(/^\s+('?)([\w-]+)\1: \[([^\]]+)\],/gm)) modes[k] = [...list.matchAll(/'(\w+)'/g)].map((m) => m[1]);

// One plain line per section: why a merchant would add it. A section missing here still gets its page.
const GROUPS = [
  ['البداية والتعريف', {
    starter: 'صفحة رئيسية كاملة بقسم واحد، تتبدّل أجزاؤها ونصوصها مع نوع المتجر. أسرع بداية.',
    hero: 'أول ما يراه الزائر: عنوان وصورة أو فيديو وزرّان.',
    marquee: 'عبارات قصيرة تمرّ في شريط، ولكل عبارة أيقونة ورابط اختياريان.',
    'trust-bar': 'بنود قليلة بما يقدّمه المتجر فعلاً، مثل التوصيل أو الخصوصية.',
    feelings: 'رسائل تشبه ما يقوله العملاء، مع الرد عليها.',
    about: 'قصة المتجر أو صاحبه بصورة وتوقيع ومؤهلات.',
    trainers: 'أشخاص الفريق بصورهم وأدوارهم.',
    press: 'شعارات الشركاء أو الجهات التي ذكرت المتجر.',
    stats: 'أرقام حقيقية تُكتب باليد، وتُعدّ عند ظهورها.',
  }],
  ['البيع والعروض', {
    packages: 'الباقات جنباً إلى جنب، بطاقات أو جدول مقارنة، مع إبراز واحدة منها.',
    courses: 'رف من المنتجات أو الدورات، من تصنيف أو باختيار اليد.',
    'featured-program': 'برنامج واحد بتفاصيله وصوره وزر الاشتراك.',
    'digital-products': 'بطاقات للملفات التي يحمّلها العميل بعد الدفع.',
    books: 'كتاب مميز بصيغه، وتحته رف لبقية كتبك.',
    membership: 'خطتا اشتراك بمفتاح تبديل، مثل شهري وسنوي.',
    gift: 'منتجات للإهداء مع رسالة جاهزة لكل مناسبة.',
    'category-grid': 'تصنيفات متجرك بصورها.',
    'featured-products': 'مجموعات منتجات في تبويبات، ومعها منتج بارز اختياري.',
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
    reels: 'مقاطع قصيرة، ومنتج تحت كل مقطع اختيارياً.',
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
const clean = (v) => String(ar(v)).replace(/<[^>]+>/g, ' ').replace(/[ \t]+/g, ' ').trim();
// The editor speaks to the merchant; the guide keeps a neutral voice
const NEUTRAL = [['ارفع صورة لغلافه', 'تُرفع له صورة غلاف'], ['صورتك الرئيسية', 'الصورة الرئيسية'], ['أرقام تكتبها أنت، ولا تُحسب', 'أرقام تُكتب باليد، ولا تُحسب'], ['كما تكتبها، مثل', 'يظهر كما كُتب، مثل'], ['فعّل «الإهداء»', 'يُفعَّل «الإهداء»'], ['إن اخترت رابطاً ظهر', 'مع رابط مختار يظهر'], ['تكتب كل رابط وأيقونته بنفسك', 'يُكتب كل رابط وأيقونته باليد'], ['وحده اختر «', 'وحده تُختار «'], ['إن لوّنت الخلفية بنفسك', 'حين تُلوَّن الخلفية باليد'], ['أضف للسلة واشترك واحجز، في', 'أزرار «أضف للسلة» و«اشترك» و«احجز»، في'], ['أنشئ الكوبون أولاً في سلة', 'يُنشأ الكوبون أولاً في سلة']];
const neutral = (t) => NEUTRAL.reduce((x, [a, b]) => x.replace(a, b), t);
const digits = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);

/** A field as the pages need it: no internal keys, no empty ones */
function field(f) {
  const out = { id: f.id, type: f.type, format: f.format ?? '', label: clean(f.label).replace(/^↳\s*/, ''), sub: clean(f.label).startsWith('↳') || undefined, help: neutral(clean(f.description)) || undefined };
  if (f.type === 'boolean') out.def = Boolean(f.value);
  else if (f.type === 'items' && f.format === 'dropdown-list') {
    out.source = f.source && f.source !== 'Manual' ? f.source : undefined;
    if (!out.source) out.options = (f.options ?? []).map((o) => ({ value: String(o.value), label: clean(o.label) })).filter((o) => o.label);
    out.multi = f.multichoice || undefined;
    const chosen = (f.selected ?? []).map((o) => String(o.value));
    if (chosen.length && out.options) out.def = chosen;
  } else if (f.type === 'number') out.def = f.value ?? undefined;
  else if (f.type === 'string') { const v = clean(f.value); if (v && !/^https?:|placeholder/.test(v)) out.def = v; }
  for (const k of ['minimum', 'maximum']) if (Number.isFinite(f[k])) out[k] = f[k];
  if (f.conditions?.length) out.when = f.conditions.map((c) => (Array.isArray(c) ? { id: c[0], value: c[2] } : { id: c.id, value: c.value }));
  if (f.fields?.length) out.fields = f.fields.filter((s) => s.type !== 'static' && clean(s.label)).map(field);
  return out;
}
function split(fields) {
  const groups = [{ title: '', fields: [] }];
  for (const f of fields) {
    if (f.type === 'static') { if (f.format === 'title') groups.push({ title: clean(f.label || f.value), fields: [] }); }
    else if (clean(f.label)) groups.at(-1).fields.push(field(f));
  }
  return groups.filter((g) => g.fields.length);
}
const q = JSON.stringify;
const front = (title, description, extra = '') => `---\ntitle: ${q(title)}\ndescription: ${q(description)}\neditUrl: false\n${extra}---\n\n`;
const write = (file, text) => { fs.mkdirSync(path.dirname(path.join(docs, file)), { recursive: true }); fs.writeFileSync(path.join(docs, file), text); };
for (const dir of ['sections', 'settings']) fs.rmSync(path.join(docs, dir), { recursive: true, force: true });
for (const f of ['sections', 'settings', 'shared']) fs.rmSync(path.join(docs, `${f}.md`), { force: true });
const bullets = (list) => list.map((t) => `- ${t}`).join('\n');

// ---- Sections
const byKey = new Map(theme.components.map((c) => [c.path.split('.')[1], c]));
const known = new Set(GROUPS.flatMap(([, m]) => Object.keys(m)));
const missing = [...byKey.keys()].filter((k) => !known.has(k));
if (missing.length) GROUPS.push(['أقسام أخرى', Object.fromEntries(missing.map((k) => [k, '']))]);
for (const k of known) if (!byKey.has(k)) console.warn('وصف لقسم غير موجود في الثيم:', k);

const LAYOUT = 'تخطيط القسم';
const parts = new Map(theme.components.map((c) => [c.path.split('.')[1], split(c.fields)]));
const layoutOf = (k) => parts.get(k).find((g) => g.title === LAYOUT)?.fields ?? [];
const count = new Map();
for (const k of byKey.keys()) for (const f of layoutOf(k)) count.set(f.id, (count.get(f.id) ?? 0) + 1);
const shared = new Set([...count].filter(([, n]) => n >= 25).map(([id]) => id));
const SHARED_TOO = new Set(['bl_space', 'bl_bg', 'bl_bg_color', 'bl_bg_image', 'bl_bg_scrim']); // Salla's own blocks carry this lighter set

const sections = [];
const sidebarSections = [{ label: 'كل الأقسام', slug: 'docs/sections' }, { label: 'الخيارات المشتركة', slug: 'docs/shared' }];
for (const [group, entries] of GROUPS) {
  const items = [];
  for (const [key, why] of Object.entries(entries)) {
    if (!byKey.has(key)) continue;
    const full = clean(byKey.get(key).title), name = full.split(' · ')[0], note = SECTIONS[key] ?? {};
    const own = parts.get(key).map((g) => (g.title === LAYOUT ? { title: 'تخطيط خاص بهذا القسم', fields: g.fields.filter((f) => !shared.has(f.id)) } : g)).filter((g) => g.fields.length);
    const s = { key, name, full, group, why, suits: modes[key] ?? ALL, everywhere: !modes[key], parts: own.map((g) => ({ title: g.title || 'الخيارات', fields: g.fields })), shared: layoutOf(key).filter((f) => shared.has(f.id)).map((f) => f.id) };
    sections.push(s);
    let page = front(name, why || name) + `import SectionHead from '../../../../components/SectionHead.astro';\nimport Fields from '../../../../components/Fields.astro';\n\n<SectionHead section="${key}" />\n\n`;
    if (note.when) page += `## متى يُستعمل\n\n${note.when}\n\n`;
    if (note.tips?.length) page += `**نصائح:**\n\n${bullets(note.tips.map((t) => t.replace(/[{}]/g, (c) => `\\${c}`)))}\n\n`;
    s.parts.forEach((g, i) => { page += `## ${g.title}\n\n<Fields section="${key}" part={${i}} />\n\n`; });
    if (s.shared.length) page += `## المسافات والخلفية والعرض\n\nلهذا القسم أيضاً ${digits(s.shared.length)} من [الخيارات المشتركة](${base}/shared/) بين الأقسام، وكلها على «تلقائي» حتى تُغيَّر.\n\n<Fields section="${key}" shared />\n`;
    write(`sections/${key}.mdx`, page);
    items.push({ label: name, slug: `docs/sections/${key}` });
  }
  sidebarSections.push({ label: group, collapsed: true, items });
}
write('sections.mdx', front('كل الأقسام', `أقسام ثيم ألماسة الـ${digits(byKey.size)} بصورها، مع فرز بحسب نوع المتجر.`)
  + `import Catalog from '../../../components/Catalog.astro';\n\nفي ألماسة ${digits(byKey.size)} قسماً تُضاف من محرّر الثيم وتُرتَّب بالسحب. كل قسم متاح في كل الأنماط، وبعضها صُمّم لأنماط بعينها.\n\n- اسم القسم في المحرّر ينتهي بأنماطه، مثل «دليل المقاسات · مادي». و«عام» تعني كل الأنماط.\n- القسم الفارغ لا يظهر للعملاء.\n- الصورة في كل بطاقة من متجر تجريبي بمحتوى توضيحي.\n\n<Catalog />\n`);

const sharedFrom = [...byKey.keys()].map(layoutOf).sort((a, b) => b.filter((f) => shared.has(f.id)).length - a.filter((f) => shared.has(f.id)).length)[0].filter((f) => shared.has(f.id));
// the picture and shade fields follow the ground they belong to; the columns are explained here too
const sharedFields = [...sharedFrom, ...[...byKey.keys()].flatMap(layoutOf).filter((f, i, l) => !shared.has(f.id) && /^bl_(cols|limit|flip)/.test(f.id) && l.findIndex((x) => x.id === f.id) === i)];
write('shared.mdx', front('الخيارات المشتركة', 'خيارات المسافات والخلفية والعرض والمحاذاة التي تتكرر في أغلب أقسام ألماسة، بصورها.')
  + `import Fields from '../../../components/Fields.astro';\n\nأغلب الأقسام فيها مجموعة «${LAYOUT}» بهذه الخيارات. كلها على «تلقائي» افتراضياً، فلا يتغيّر شيء حتى يُختار غيره. وقد يغيب بعضها عن قسم لا يحتاجه.\n\n## نصائح قبل التغيير\n\n- الثيم يوزّع المسافات والخلفيات بنفسه، فيُغيَّر الخيار لحاجة واضحة لا لكل قسم.\n- خلفية مختلفة لقسم واحد من كل ثلاثة تكفي لتنويع الصفحة.\n- «اسم الرابط» يفيد في ربط زر الواجهة بقسم في الصفحة نفسها.\n\n## الخيارات\n\n<Fields common />\n`);

// ---- Settings: a title that starts with an Arabic number opens a page, any other is a heading in it
const groups = [];
for (const g of split(theme.settings)) {
  const m = g.title.match(/^([٠-٩]+) · ([^—]+)(?:— (.+))?$/);
  if (m) groups.push({ n: m[1], name: m[2].trim(), about: (m[3] ?? '').trim(), parts: [{ title: '', fields: g.fields }] });
  else if (groups.length) groups.at(-1).parts.push(g);
  else groups.push({ n: '٠', name: 'إعدادات سلة المشتركة', about: 'خيارات عامة من سلة', parts: [g] });
}
// a numbered title whose own fields all sit under headings has no first part: split() drops it, so it is put back
{ const names = theme.settings.filter((s) => s.type === 'static' && s.format === 'title').map((s) => clean(s.label || s.value)).filter((t) => /^[٠-٩]+ · /.test(t)); for (const t of names) if (!groups.some((g) => t.startsWith(`${g.n} · `))) throw new Error(`مجموعة بلا صفحة: ${t}`); }
const sidebarSettings = [{ label: 'كل المجموعات', slug: 'docs/settings' }, { label: 'فهرس كل الخيارات', slug: 'docs/options' }];
groups.forEach((g, i) => {
  g.slug = `group-${String(i + 1).padStart(2, '0')}`; g.title = g.n === '٠' ? g.name : `${g.n} · ${g.name}`;
  const note = GROUP_NOTES[i + 1] ?? {};
  let page = front(g.title, `${g.about || g.name}: كل خيار بقيمه وافتراضيه وما يغيّره في المتجر.`) + `import Fields from '../../../../components/Fields.astro';\n\n`;
  page += `**مكانها في المحرّر:** خيارات التصميم ← «${g.title}${g.about ? ` — ${g.about}` : ''}».\n\n`;
  if (note.where) page += `**أين يظهر أثرها:** ${note.where}\n\n`;
  if (note.tips?.length) page += `## قبل التغيير\n\n${bullets(note.tips)}\n\n`;
  g.parts.forEach((p, j) => { page += `## ${p.title || 'الخيارات'}\n\n<Fields group="${g.slug}" part={${j}} />\n\n`; });
  write(`settings/${g.slug}.mdx`, page);
  sidebarSettings.push({ label: g.title, slug: `docs/settings/${g.slug}` });
});
const total = groups.flatMap((g) => g.parts.flatMap((p) => p.fields)).length;
write('settings.mdx', front('الإعدادات العامة', 'مجموعات إعدادات ثيم ألماسة، وما تتحكم به كل مجموعة.')
  + `import Groups from '../../../components/Groups.astro';\n\nالإعدادات العامة تسري على المتجر كله. مكانها في محرّر الثيم تحت «خيارات التصميم»، مرتّبة بالأرقام نفسها هنا: ${digits(groups.length)} مجموعة فيها ${digits(total)} خياراً. أغلب الأشكال على «حسب نوع المتجر» حتى يُختار غيرها.\n\n<Groups />\n\nللبحث عن خيار باسمه: [فهرس كل الخيارات](${base}/options/).\n`);
fs.mkdirSync(path.join(root, 'src/data'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/data/theme.json'), JSON.stringify({ groups, sections, shared: sharedFields }, null, 1));
fs.writeFileSync(path.join(root, 'src/sidebar.json'), JSON.stringify({ sections: sidebarSections, settings: sidebarSettings }, null, 1));
const n = (l) => l.reduce((t, f) => t + 1 + n(f.fields ?? []), 0);
console.log(`${sections.length} قسماً فيها ${[...parts.values()].flat().reduce((t, g) => t + n(g.fields), 0)} حقلاً، و${groups.length} مجموعة فيها ${total} إعداداً، و${sharedFields.length} خياراً مشتركاً`, missing.length ? `بلا وصف: ${missing}` : '');
