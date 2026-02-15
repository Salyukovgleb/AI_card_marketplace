"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/landing/ThemeToggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#features", label: "Возможности" },
  { href: "#how", label: "Как работает" },
  { href: "#examples", label: "Примеры" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0.65, 0.25, 0.95] }}
        className={cn(
          "border-b border-transparent transition-all duration-300",
          isScrolled && "border-white/10 bg-background/70 shadow-[0_12px_36px_rgba(2,8,23,0.35)] backdrop-blur-2xl",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5 rounded-xl p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xs font-semibold text-accent">
              AI
            </span>
            <span className="font-heading text-sm font-semibold tracking-wide text-foreground/92 sm:text-base">
              AI Card Studio
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-foreground/62 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="h-9 rounded-xl px-3.5 text-foreground/80 hover:text-foreground">
              <Link href="/auth">Войти</Link>
            </Button>
            <Button asChild size="sm" className="group relative h-9 overflow-hidden rounded-xl px-4">
              <Link href="/auth">
                <span className="relative z-10">Запустить</span>
                <span className="pointer-events-none absolute inset-y-0 -left-12 z-0 w-10 rotate-[24deg] bg-white/35 opacity-0 transition-all duration-500 group-hover:left-[calc(100%+1.5rem)] group-hover:opacity-100" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </header>
  );
}
