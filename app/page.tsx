"use client";

import { motion } from "framer-motion";
import { FeatureTiles } from "@/components/landing/FeatureTiles";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <motion.div
        aria-hidden
        animate={{ x: [-12, 22, -12], y: [0, -18, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[-220px] top-[-280px] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.22),transparent_72%)] blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [18, -24, 18], y: [0, 14, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[-220px] top-[80px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.17),transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-280px] left-1/2 h-[560px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.1),transparent_72%)] blur-3xl"
      />

      <Header />
      <main className="relative z-10">
        <Hero />
        <FeatureTiles />
      </main>
      <Footer />
    </div>
  );
}
