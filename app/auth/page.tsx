"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { ArrowRight, CheckCircle2, WandSparkles } from "lucide-react";
import { authFormSchema } from "@/lib/schemas";
import { PageTransition } from "@/components/domain/page-transition";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuthStore } from "@/store/use-auth-store";
import type { UserRole } from "@/lib/types";

type AuthFormValues = {
  name: string;
  email: string;
  role: UserRole;
};

const tourSlides = [
  {
    title: "1. Загрузка",
    text: "Добавьте фото товара, логотип, описание и ключевые УТП.",
  },
  {
    title: "2. Генерация и редактор",
    text: "Получите 4–5 концептов, откройте в редакторе и экспортируйте в PNG/JPG.",
  },
];

export default function AuthPage() {
  const router = useRouter();
  const [tourStep, setTourStep] = useState(0);
  const login = useAuthStore((state) => state.login);
  const user = useAuthStore((state) => state.user);
  const onboardingCompleted = useAuthStore((state) => state.onboardingCompleted);
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(authFormSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "user",
    },
  });

  useEffect(() => {
    if (user && onboardingCompleted) {
      router.replace("/dashboard");
    }
  }, [onboardingCompleted, router, user]);

  const hasUserWithoutTour = useMemo(() => Boolean(user && !onboardingCompleted), [onboardingCompleted, user]);
  const roleValue = useWatch({ control: form.control, name: "role" });

  const handleSubmit = (values: AuthFormValues) => {
    login(values);
  };

  if (hasUserWithoutTour) {
    const slide = tourSlides[tourStep];

    return (
      <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-8 sm:px-8">
        <PageTransition>
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="text-2xl">Быстрый тур</CardTitle>
              <CardDescription>Пара экранов перед началом работы</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-2xl border border-border bg-muted/30 p-6">
                <p className="text-xs uppercase tracking-[0.1em] text-foreground/55">Шаг {tourStep + 1} из 2</p>
                <h3 className="mt-2 text-xl font-semibold">{slide.title}</h3>
                <p className="mt-2 text-sm text-foreground/65">{slide.text}</p>
              </div>

              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={() => completeOnboarding()}>
                  Пропустить
                </Button>
                {tourStep < tourSlides.length - 1 ? (
                  <Button onClick={() => setTourStep((value) => value + 1)}>
                    Далее
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      completeOnboarding();
                      router.push("/dashboard");
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Перейти в дашборд
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </PageTransition>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center px-4 py-8 sm:px-8">
      <div className="grid w-full gap-5 md:grid-cols-2">
        <PageTransition>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Вход в AI Card Studio</CardTitle>
              <CardDescription>Логин/регистрация (MVP-заглушка)</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="space-y-2">
                  <Label htmlFor="name">Имя</Label>
                  <Input id="name" placeholder="Анна" {...form.register("name")} />
                  {form.formState.errors.name ? (
                    <p className="text-xs text-red-400">{form.formState.errors.name.message}</p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Эл. почта</Label>
                  <Input id="email" placeholder="you@company.com" {...form.register("email")} />
                  {form.formState.errors.email ? (
                    <p className="text-xs text-red-400">{form.formState.errors.email.message}</p>
                  ) : null}
                </div>

                <div className="space-y-2">
                  <Label>Роль</Label>
                  <Select
                    value={roleValue}
                    onValueChange={(value) => form.setValue("role", value as UserRole)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите роль" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">Пользователь</SelectItem>
                      <SelectItem value="admin">Админ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button className="w-full" type="submit">
                  Продолжить
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </PageTransition>

        <PageTransition>
          <Card className="h-full bg-gradient-to-br from-panel to-panel/60">
            <CardHeader>
              <CardTitle className="text-xl">MVP-процесс</CardTitle>
              <CardDescription>Загрузка → Генерация → Редактор → Экспорт</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 text-sm">
              {[
                "Загрузите фото и данные товара",
                "Выберите формат и стиль карточки",
                "Получите 4–5 вариантов от AI",
                "Отредактируйте в Canva-style редакторе",
                "Экспортируйте PNG/JPG",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-xl border border-border/70 bg-muted/20 p-3">
                  <WandSparkles className="mt-0.5 h-4 w-4 text-accent" />
                  <p className="text-foreground/75">{item}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </PageTransition>
      </div>
    </main>
  );
}
