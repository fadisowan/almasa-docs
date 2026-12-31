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

صفحات الأقسام والإعدادات و`src/data/theme.json` مولّدة، فلا تُعدّل باليد:

```bash
node scripts/sync.mjs <twilight.json> <sectionModes.ts>
```

- **الشرح:** `src/data/explain-sections.mjs` للأقسام وحقولها، و`src/data/explain-settings.mjs` للإعدادات.
- **الصور:** `src/assets/shots/`. صورة القيمة تظهر وحدها تحت خيارها حسب اسمها: `set-<الإعداد>-<القيمة>`، أو `sec-<القسم>-<الحقل>-<القيمة>`، أو `shared-<الحقل>-<القيمة>`، والقيمة `example` لمثال واحد.
- **الفحص:** `npm run validate` يفشل إن وُجد إعداد أو قسم أو حقل بلا ذكر أو بلا شرح، أو رابط مكسور. ويقارن بملف الثيم إن وُجد في `../../twilight.json` أو في المتغير `TWILIGHT_JSON`.
