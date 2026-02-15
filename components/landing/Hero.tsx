"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { MockPreview } from "@/components/landing/MockPreview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  { value: "4–5", label: "вариантов за генерацию" },
  { value: "1 клик", label: "до редактора и экспорта" },
  { value: "100%", label: "контроль в ручной правке" },
];

const smoothEase: [number, number, number, number] = [0.2, 0.65, 0.25, 0.95];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: smoothEase },
  },
};

export function Hero() {
  return (
    <section
      id="how"
      className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-8 md:pb-20 md:pt-16 lg:grid-cols-[1.03fr_0.97fr]"
    >
      <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-7">
        <motion.div variants={itemVariants}>
          <Badge variant="secondary" className="gap-2 border-white/10 bg-panel/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/70">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Quiet Luxury Editor
          </Badge>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-heading text-5xl font-semibold leading-[0.95] tracking-[-0.03em] text-foreground sm:text-6xl md:text-7xl"
        >
          <span className="block">Премиальный</span>
          <span className="block">конструктор</span>
          <span className="block">карточек для</span>
          <span className="block text-foreground/82">маркетплейсов</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="max-w-xl text-sm leading-relaxed text-foreground/66 sm:text-base md:text-lg">
          От загрузки товара до готового экспорта за несколько минут: AI создаёт варианты, вы вносите точные правки и выпускаете карточки в прод.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="group relative overflow-hidden shadow-[0_18px_42px_rgba(4,120,87,0.34)] transition-transform hover:-translate-y-0.5">
            <Link href="/auth">
              <span className="relative z-10">Запустить студию</span>
              <ArrowRight className="relative z-10 h-4 w-4" />
              <span className="pointer-events-none absolute inset-y-0 -left-12 z-0 w-10 rotate-[24deg] bg-white/40 opacity-0 transition-all duration-500 group-hover:left-[calc(100%+1.8rem)] group-hover:opacity-100" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="border border-white/10 bg-panel/60 hover:-translate-y-0.5 hover:bg-panel/80">
            <Link href="/dashboard">Перейти в дашборд</Link>
          </Button>
        </motion.div>

        <motion.div variants={itemVariants} className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          {metrics.map((metric) => (
            <Card key={metric.label} className="border-white/10 bg-panel/65 shadow-[0_16px_36px_rgba(2,8,23,0.28)]">
              <CardContent className="space-y-1 p-4">
                <p className="font-heading text-xl font-semibold text-foreground">{metric.value}</p>
                <p className="text-xs text-foreground/62">{metric.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        id="examples"
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.18, ease: smoothEase }}
        className="relative"
      >
        <MockPreview />
      </motion.div>
    </section>
  );
}
