import type { Marketplace, Ratio, StyleKind } from "@/lib/types";

export const MARKETPLACE_OPTIONS: Array<{ value: Marketplace; label: string }> = [
  { value: "wb", label: "Wildberries" },
  { value: "ozon", label: "Ozon" },
  { value: "avito", label: "Avito" },
  { value: "shopify", label: "Shopify" },
  { value: "universal", label: "Универсальный" },
];

export const RATIO_OPTIONS: Array<{ value: Ratio; label: string }> = [
  { value: "1:1", label: "1:1" },
  { value: "4:5", label: "4:5" },
  { value: "16:9", label: "16:9" },
];

export const LANGUAGE_OPTIONS = [
  { value: "ru", label: "Русский" },
  { value: "en", label: "Английский" },
] as const;

export const STYLE_PRESETS: Array<{
  value: StyleKind;
  label: string;
  description: string;
  palette: string;
  fontPair: string;
}> = [
  {
    value: "minimal",
    label: "Минимализм",
    description: "Чистая композиция, спокойная типографика",
    palette: "Сланец",
    fontPair: "Manrope + Inter",
  },
  {
    value: "bold",
    label: "Смелый",
    description: "Контрастные блоки и акцентные заголовки",
    palette: "Оникс",
    fontPair: "Manrope + Space Grotesk",
  },
  {
    value: "premium",
    label: "Премиум",
    description: "Тихая роскошь, мягкие тени, много воздуха",
    palette: "Карбон + Изумруд",
    fontPair: "Manrope + Inter",
  },
  {
    value: "tech",
    label: "Тех",
    description: "Геометрия, ясная сетка, холодный синий акцент",
    palette: "Графит + Синий",
    fontPair: "Inter + Mono",
  },
  {
    value: "beauty",
    label: "Бьюти",
    description: "Нежные градиенты и элегантная типографика",
    palette: "Тауп + Роза",
    fontPair: "Manrope + Serif",
  },
  {
    value: "kids",
    label: "Детский",
    description: "Яркий, дружелюбный, мягкие формы",
    palette: "Лайм + Небо",
    fontPair: "Rounded + Inter",
  },
];

export const RATIO_DIMENSIONS: Record<Ratio, { width: number; height: number }> = {
  "1:1": { width: 1080, height: 1080 },
  "4:5": { width: 1080, height: 1350 },
  "16:9": { width: 1600, height: 900 },
};

export const GENERATION_STEPS = [
  { key: "prepare", label: "Подготовка данных" },
  { key: "concept", label: "Создание концептов" },
  { key: "render", label: "Рендер макетов" },
  { key: "post", label: "Пост-обработка" },
];
