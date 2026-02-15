"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart, Star } from "lucide-react";

export function MockPreview() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-[640px] [perspective:1800px]">
      <motion.div
        aria-hidden
        animate={shouldReduceMotion ? undefined : { x: [-14, 18, -14], y: [4, -10, 4] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-8 top-16 h-60 w-60 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.35),transparent_70%)] blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={shouldReduceMotion ? undefined : { x: [14, -14, 14], y: [-6, 10, -6] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-0 top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.24),transparent_72%)] blur-3xl"
      />

      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-[440px] w-full [transform-style:preserve-3d] sm:h-[540px]"
      >
        <motion.div
          aria-hidden
          animate={shouldReduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 m-auto h-[430px] w-[430px] rounded-full border border-white/8"
        />
        <motion.div
          aria-hidden
          animate={shouldReduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute inset-0 m-auto h-[340px] w-[340px] rounded-full border border-white/8"
        />

        <div
          className="absolute left-[4%] top-[8%] h-[72%] w-[74%] [transform-style:preserve-3d]"
          style={{ transform: "translate3d(0,0,-150px) rotateY(15deg) rotateX(10deg)" }}
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -9, 0], rotateZ: [0, -1, 0] }}
            transition={{ duration: 7.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full rounded-[28px] border border-white/10 bg-gradient-to-br from-[#1e2730] to-[#11161e] p-5 shadow-[0_42px_90px_rgba(0,0,0,0.5)] [backface-visibility:hidden] will-change-transform"
          >
            <div className="h-9 rounded-xl bg-white/6" />
            <div className="mt-4 h-[58%] rounded-2xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/8" />
            <div className="mt-3 h-3 w-4/5 rounded-full bg-white/20" />
            <div className="mt-2 h-3 w-1/2 rounded-full bg-white/12" />
          </motion.div>
        </div>

        <div
          className="absolute left-[20%] top-[16%] h-[74%] w-[74%] [transform-style:preserve-3d]"
          style={{ transform: "translate3d(0,0,-40px) rotateY(-11deg) rotateX(8deg)" }}
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 7, 0], rotateZ: [0, 1.1, 0] }}
            transition={{ duration: 6.6, repeat: Infinity, ease: "easeInOut", delay: 0.35 }}
            className="h-full w-full rounded-[30px] border border-white/10 bg-gradient-to-br from-[#202b36] to-[#111824] p-5 shadow-[0_35px_80px_rgba(0,0,0,0.45)] [backface-visibility:hidden] will-change-transform"
          >
            <div className="flex items-center justify-between">
              <div className="h-7 w-24 rounded-lg bg-white/10" />
              <div className="h-7 w-16 rounded-lg bg-emerald-400/25" />
            </div>
            <div className="mt-4 h-[57%] rounded-2xl bg-[linear-gradient(130deg,#2f8f7a4a,#1b2433)]" />
            <div className="mt-3 h-3 w-3/4 rounded-full bg-white/20" />
            <div className="mt-2 h-3 w-2/5 rounded-full bg-white/12" />
          </motion.div>
        </div>

        <div
          className="absolute right-[4%] top-[18%] h-[74%] w-[76%] [transform-style:preserve-3d]"
          style={{ transform: "translate3d(0,0,64px) rotateY(-16deg) rotateX(10deg)" }}
        >
          <div className="h-full w-full rounded-[32px] border border-emerald-300/20 bg-gradient-to-br from-[#1f2630] via-[#161b22] to-[#10161c] p-5 shadow-[0_46px_104px_rgba(4,120,87,0.24)] [backface-visibility:hidden] will-change-transform">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/25 bg-fuchsia-400/15 px-3 py-1 text-[11px] text-fuchsia-100">
                WB preview
              </div>
              <div className="h-8 w-[4.5rem] rounded-lg border border-emerald-300/20 bg-emerald-400/24 px-3 text-center text-[11px] leading-8 text-emerald-100">
                4:5
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-[#121722] p-3">
              <div className="rounded-2xl border border-zinc-200/80 bg-white p-2.5 shadow-[0_18px_34px_rgba(8,12,24,0.25)]">
                <div className="relative h-[208px] rounded-xl bg-[radial-gradient(circle_at_50%_18%,#ffffff,#eef2f8_62%,#e6ebf5)]">
                  <div className="absolute left-2 top-2 inline-flex rounded-md bg-[#cb11ab] px-2 py-1 text-[10px] font-semibold text-white shadow-[0_8px_20px_rgba(203,17,171,0.35)]">
                    -35%
                  </div>
                  <div className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-500 shadow-sm">
                    <Heart className="h-3.5 w-3.5" />
                  </div>
                  <div className="absolute bottom-4 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(203,17,171,0.18),transparent_70%)]" />
                  <div className="absolute bottom-6 left-1/2 h-[118px] w-[86px] -translate-x-1/2 rounded-[28px] bg-[linear-gradient(165deg,#1f2734,#3f4f68)] shadow-[0_18px_28px_rgba(18,24,37,0.28)]" />
                  <div className="absolute bottom-4 left-1/2 h-[16px] w-[120px] -translate-x-1/2 rounded-full bg-zinc-800/20 blur-[2px]" />
                  <div className="absolute bottom-2 left-2 inline-flex rounded-md bg-zinc-900/70 px-2 py-1 text-[10px] font-medium text-white">
                    Хит продаж
                  </div>
                </div>

                <div className="space-y-2 px-1 pb-1 pt-3 text-zinc-900">
                  <div className="line-clamp-2 text-[12px] leading-snug text-zinc-700">
                    Умная кофемашина капсульная, 19 бар, автоочистка
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="text-[23px] font-bold leading-none text-[#cb11ab]">3 490 ₽</div>
                    <div className="text-[11px] text-zinc-400 line-through">5 390 ₽</div>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500">
                    <div className="inline-flex items-center gap-1.5">
                      <Star className="h-3.5 w-3.5 fill-[#ffb800] text-[#ffb800]" />
                      4.9 · 2 134
                    </div>
                    <span>Доставка завтра</span>
                  </div>
                  <div className="mt-1.5 flex h-8 items-center justify-center rounded-lg bg-[#cb11ab] text-[12px] font-semibold text-white">
                    В корзину
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
