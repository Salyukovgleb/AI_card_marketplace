"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Gauge,
  Layers3,
  ShieldCheck,
  UploadCloud,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const features: Feature[] = [
  {
    icon: UploadCloud,
    title: "Импорт ассетов",
    text: "Фото товара, брендовые элементы и тексты загружаются в один поток.",
  },
  {
    icon: Wand2,
    title: "AI-генерация",
    text: "Система собирает 4–5 карточек под формат, маркетплейс и стиль.",
  },
  {
    icon: Layers3,
    title: "Canva-style редактор",
    text: "Слои, выравнивание, safe-area и быстрые пресеты в реальном времени.",
  },
];

const chips = [
  { icon: BadgeCheck, text: "Prompt templates из админки" },
  { icon: Gauge, text: "Прогресс генерации и логи шагов" },
  { icon: ShieldCheck, text: "Экспорт PNG/JPG для маркетплейсов" },
];

export function FeatureTiles() {
  return (
    <section id="features" className="mx-auto w-full max-w-7xl space-y-5 px-4 pb-20 sm:px-8">
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: 0.07 * index, ease: [0.2, 0.65, 0.25, 0.95] }}
            >
              <Card className="h-full border-white/10 bg-panel/70 transition-shadow hover:shadow-[0_18px_44px_rgba(2,8,23,0.34)]">
                <CardContent className="space-y-4 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-accent/25 bg-accent/12 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-heading text-xl font-semibold tracking-tight">{feature.title}</h2>
                  <p className="text-sm leading-relaxed text-foreground/66">{feature.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.2, 0.65, 0.25, 0.95] }}
        className="flex flex-wrap gap-2"
      >
        {chips.map((chip) => {
          const Icon = chip.icon;
          return (
            <Badge
              key={chip.text}
              variant="secondary"
              className="gap-2 rounded-xl border-white/10 bg-panel/60 px-3.5 py-2 text-[13px] text-foreground/72"
            >
              <Icon className="h-3.5 w-3.5 text-accent" />
              {chip.text}
            </Badge>
          );
        })}
      </motion.div>
    </section>
  );
}
