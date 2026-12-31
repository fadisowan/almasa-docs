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
      description: 'التوثيق العربي لثيم ألماسة على منصة سلة: خمسة أنماط، وستون قسماً، وكل الإعدادات العامة.',
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'العربية', lang: 'ar', dir: 'rtl' } },
      customCss: ['./src/styles/custom.css'],
      components: { Head: './src/components/Head.astro' },
      sidebar: [
        { label: 'الرئيسية', link: '/' },
        { label: 'ابدأ هنا', slug: 'docs/start' },
        { label: 'الأنماط الخمسة', slug: 'docs/styles' },
        { label: 'الإعدادات العامة', collapsed: true, items: ref.settings },
        { label: 'الأقسام', items: ref.sections },
        {
          label: 'الصفحات',
          collapsed: true,
          items: [
            { label: 'صفحة المنتج', slug: 'docs/pages/product' },
            { label: 'التصنيف والبحث', slug: 'docs/pages/category' },
            { label: 'السلة', slug: 'docs/pages/cart' },
            { label: 'المدونة والمقالات', slug: 'docs/pages/blog' },
            { label: 'حساب العميل', slug: 'docs/pages/account' },
          ],
        },
        { label: 'الأسئلة الشائعة', slug: 'docs/faq' },
        { label: 'سجل التحديثات', slug: 'docs/changelog' },
      ],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      pagination: true,
      lastUpdated: false,
    }),
  ],
});
