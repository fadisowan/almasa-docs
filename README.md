# دليل ألماسة

توثيق ثيم «ألماسة» لمتاجر سلة. عربي، مبني بـ Astro Starlight، ويُنشر تلقائياً مع كل دفع إلى `main`:

https://fadisowan.github.io/almasa-docs/docs/start/

## التشغيل

```bash
npm ci
npm run dev
npm run build && npm run validate
```

## تحديث المرجع من الثيم

صفحات الأقسام والإعدادات مولّدة، فلا تُعدّل بيدك:

```bash
node scripts/sync.mjs <twilight.json> <sectionModes.ts>
```

سطر التعريف بكل قسم في أول `scripts/sync.mjs`، وصور الأقسام في `src/assets/sections/`. وبقية الصفحات مكتوبة بيد في `src/content/docs/`.
