import Link from "next/link";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="relative z-10">
      <div className="mx-auto w-full max-w-7xl px-4 pb-10 sm:px-8">
        <Separator className="mb-6 bg-white/10" />
        <div className="flex flex-col gap-4 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AI Card Studio</p>
          <div className="flex items-center gap-5">
            <Link href="/policy" className="transition-colors hover:text-foreground">
              Политика
            </Link>
            <Link href="/contacts" className="transition-colors hover:text-foreground">
              Контакты
            </Link>
            <Link href="/docs" className="transition-colors hover:text-foreground">
              Документация
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
