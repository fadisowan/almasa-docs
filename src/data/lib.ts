// Reads the theme's own fields (theme.json), their written explanations and their pictures for the pages.
import type { ImageMetadata } from 'astro';
import theme from './theme.json';
import { COMMON, FIELDS } from './explain-sections.mjs';
import { SETTINGS } from './explain-settings.mjs';

export type Field = any;
export const base = '/almasa-docs/docs';
export const data = theme as any;
export const MODES: Record<string, string> = { coach: 'كوتش', services: 'خدمات', digital: 'رقمي', physical: 'مادي', perfume: 'عطور' };
export const digits = (n: number | string) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/shots/*.webp', { eager: true });
const byName = new Map(Object.entries(files).map(([p, m]) => [p.split('/').pop()!.replace('.webp', ''), m.default]));
export const shot = (name: string) => byName.get(name);
const covers = import.meta.glob<{ default: ImageMetadata }>('../assets/sections/*.webp', { eager: true });
export const cover = (key: string) => covers[`../assets/sections/${key}.webp`]?.default;

export const section = (key: string) => data.sections.find((s: any) => s.key === key);
export const group = (slug: string) => data.groups.find((g: any) => g.slug === slug);

/** The written explanation: the section's own, then the word every section shares, then the setting's */
export function explain(scope: string, id: string): { what?: string; options?: Record<string, string>; tip?: string } {
  const own = scope === 'set' ? (SETTINGS as any)[id] : (FIELDS as any)[scope]?.[id];
  const common = scope === 'set' ? undefined : (COMMON as any)[id];
  const o = typeof own === 'string' ? { what: own } : own;
  const c = typeof common === 'string' ? { what: common } : common;
  return { ...c, ...o, options: { ...(c?.options ?? {}), ...(o?.options ?? {}) } };
}

export const values = (f: Field) => (f.type === 'boolean' ? [{ value: 'false', label: 'مطفأ' }, { value: 'true', label: 'مشغّل' }] : f.options ?? []);

/** The name of the picture of one value: the setting's, the section's own, or the one shot for every section */
export function pictureName(scope: string, id: string, value: string) {
  const name = scope === 'set' ? `set-${id}-${value}` : scope === 'shared' ? `shared-${id}-${value}` : `sec-${scope}-${id}-${value}`;
  return shot(name) ? name : '';
}

const KIND: Record<string, string> = { text: 'نص قصير', textarea: 'نص طويل', image: 'صورة', color: 'لون', url: 'رابط', icon: 'أيقونة', 'variable-list': 'رابط' };
const SOURCE: Record<string, string> = { products: 'منتجات من المتجر', categories: 'تصنيفات من المتجر', brands: 'ماركات من المتجر', products_tags: 'وسم من المتجر' };
export function kind(f: Field) {
  if (f.type === 'boolean') return 'مفتاح';
  if (f.type === 'collection') return 'قائمة بنود';
  if (f.type === 'number') return 'رقم';
  if (f.format === 'variable-list') return 'رابط';
  if (f.source) return SOURCE[f.source] ?? KIND[f.format] ?? 'اختيار من المتجر';
  if (f.options) return f.multi ? 'اختيار متعدد' : 'اختيار واحد';
  return KIND[f.format] ?? 'نص';
}
export function initial(f: Field): string {
  if (f.type === 'boolean') return f.def ? 'مشغّل' : 'مطفأ';
  if (f.type === 'number') return f.def === undefined ? 'فارغ' : digits(f.def);
  if (f.type === 'collection') return '';
  if (f.options) return (f.def ?? []).map((v: string) => f.options.find((o: any) => o.value === v)?.label).filter(Boolean).join('، ') || 'بلا اختيار';
  if (f.format === 'color') return 'لون اللوحة';
  if (typeof f.def === 'string') { const t = f.def.replace(/\s*\n\s*/g, ' / '); return t.length > 70 ? `«${t.slice(0, 66).trimEnd()}…»` : `«${t}»`; }
  return 'فارغ';
}
/** When the editor shows the field, in the editor's own words */
export function condition(f: Field, all: Field[]): string {
  return (f.when ?? []).map((c: any) => {
    const on = all.find((x) => x.id === c.id || x.id === String(c.id).split('.').pop());
    if (!on) return '';
    const value = on.type === 'boolean' ? (c.value ? 'مشغّل' : 'مطفأ') : on.options?.find((o: any) => o.value === String(c.value))?.label ?? c.value;
    return `«${on.label}» على «${value}»`;
  }).filter(Boolean).join('، و');
}
