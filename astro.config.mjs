import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';

// Written by scripts/sync.mjs with the section and settings pages
const ref = JSON.parse(fs.readFileSync(new URL('./src/sidebar.json', import.meta.url), 'utf8'));

export default defineConfig({
  site: 'https://fadisowan.github.io',
  base: '/almasa-docs',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'دليل ألماسة',
      logo: { src: './public/favicon.svg', alt: '' },
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://fadisowan.github.io/almasa-docs/og.jpg' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://fadisowan.github.io/almasa-docs/og.jpg' } },
      ],
      description: 'دليل ثيم ألماسة لمتاجر سلة: خمسة أنماط، وستون قسماً، وكل إعداد بشرحه وصورته.',
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'العربية', lang: 'ar', dir: 'rtl' } },
      customCss: ['./src/styles/custom.css'],
      components: { Head: './src/components/Head.astro' },
      sidebar: [
        {
          label: 'البداية',
          items: [
            { label: 'ابدأ هنا', slug: 'docs/start' },
            { label: 'اختيار النمط', slug: 'docs/styles' },
            { label: 'ترتيب الصفحة الرئيسية', slug: 'docs/guide/home' },
          ],
        },
        {
          label: 'تصميم المتجر',
          items: [
            { label: 'الهيدر والقوائم', slug: 'docs/guide/header' },
            { label: 'الفوتر', slug: 'docs/guide/footer' },
            { label: 'الألوان والخطوط', slug: 'docs/guide/colors' },
            { label: 'الوضع الداكن', slug: 'docs/guide/dark' },
            { label: 'بطاقة المنتج', slug: 'docs/guide/cards' },
            { label: 'مقاسات الصور', slug: 'docs/guide/images' },
          ],
        },
        {
          label: 'صفحات المتجر',
          collapsed: true,
          items: [
            { label: 'صفحة المنتج', slug: 'docs/pages/product' },
            { label: 'التصنيف والبحث', slug: 'docs/pages/category' },
            { label: 'السلة', slug: 'docs/pages/cart' },
            { label: 'المدونة والمقالات', slug: 'docs/pages/blog' },
            { label: 'حساب العميل', slug: 'docs/pages/account' },
          ],
        },
        {
          label: 'التواصل واللغة',
          collapsed: true,
          items: [
            { label: 'واتساب والتواصل', slug: 'docs/guide/whatsapp' },
            { label: 'العربية والإنجليزية', slug: 'docs/guide/languages' },
          ],
        },
        { label: 'الأقسام', collapsed: true, items: ref.sections },
        { label: 'الإعدادات العامة', collapsed: true, items: ref.settings },
        {
          label: 'المساعدة',
          items: [
            { label: 'حل المشاكل', slug: 'docs/guide/troubleshooting' },
            { label: 'الأسئلة الشائعة', slug: 'docs/faq' },
            { label: 'سجل التحديثات', slug: 'docs/changelog' },
            { label: 'كيف تقيّم الثيم', slug: 'docs/guide/rate' },
          ],
        },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      pagination: true,
      lastUpdated: false,
    }),
  ],
});
