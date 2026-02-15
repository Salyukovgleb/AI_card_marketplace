"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { MARKETPLACE_OPTIONS, RATIO_OPTIONS, STYLE_PRESETS } from "@/lib/constants";
import { createProjectApi } from "@/lib/api-client";
import {
  wizardStepOneSchema,
  wizardStepThreeSchema,
  wizardStepTwoSchema,
} from "@/lib/schemas";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { UploadZone } from "@/components/domain/upload-zone";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useWizardStore } from "@/store/use-wizard-store";
import type { Asset, StyleKind } from "@/lib/types";

const languageOptions = [
  { value: "ru", label: "Русский" },
  { value: "en", label: "Английский" },
] as const;

export default function NewProjectPage() {
  const router = useRouter();
  const { draft, step, setStep, patchDraft, reset } = useWizardStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const imageAssets = useMemo(() => draft.assets.filter((item) => item.type === "image"), [draft.assets]);
  const logoAssets = useMemo(() => draft.assets.filter((item) => item.type === "logo"), [draft.assets]);

  const setTypeAssets = (type: "image" | "logo", items: Asset[]) => {
    const rest = draft.assets.filter((asset) => asset.type !== type);
    patchDraft({ assets: [...rest, ...items] });
  };

  const validateCurrentStep = () => {
    if (step === 1) {
      const result = wizardStepOneSchema.safeParse({
        name: draft.name,
        category: draft.category,
        marketplace: draft.marketplace,
        ratio: draft.ratio,
        language: draft.language,
      });

      if (!result.success) {
        const nextErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          const key = issue.path[0];
          if (typeof key === "string") {
            nextErrors[key] = issue.message;
          }
        });
        setErrors(nextErrors);
        return false;
      }
    }

    if (step === 2) {
      const result = wizardStepTwoSchema.safeParse({
        title: draft.title,
        description: draft.description,
        usp: draft.usp,
        price: draft.price,
        discount: draft.discount,
        brandName: draft.brandName,
      });

      if (!result.success || draft.assets.filter((item) => item.type === "image").length === 0) {
        const nextErrors: Record<string, string> = {};
        result.error?.issues.forEach((issue) => {
          const key = issue.path[0];
          if (typeof key === "string") {
            nextErrors[key] = issue.message;
          }
        });

        if (draft.assets.filter((item) => item.type === "image").length === 0) {
          nextErrors.assets = "Добавьте хотя бы одно фото товара";
        }

        setErrors(nextErrors);
        return false;
      }
    }

    if (step === 3) {
      const result = wizardStepThreeSchema.safeParse({
        style: draft.style,
        palette: draft.palette,
        fontPair: draft.fontPair,
      });

      if (!result.success) {
        const nextErrors: Record<string, string> = {};
        result.error.issues.forEach((issue) => {
          const key = issue.path[0];
          if (typeof key === "string") {
            nextErrors[key] = issue.message;
          }
        });
        setErrors(nextErrors);
        return false;
      }
    }

    setErrors({});
    return true;
  };

  const nextStep = () => {
    if (!validateCurrentStep()) {
      return;
    }

    setStep(Math.min(4, step + 1));
  };

  const prevStep = () => {
    setErrors({});
    setStep(Math.max(1, step - 1));
  };

  const submit = async () => {
    const finalValidation = z
      .object({
        name: z.string().min(2),
        category: z.string().min(2),
        title: z.string().min(2),
      })
      .safeParse({
        name: draft.name,
        category: draft.category,
        title: draft.title,
      });

    if (!finalValidation.success) {
      toast.error("Заполните обязательные поля");
      setStep(1);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await createProjectApi({
        name: draft.name,
        category: draft.category,
        marketplace: draft.marketplace,
        ratio: draft.ratio,
        language: draft.language,
        assets: draft.assets,
        fields: {
          title: draft.title,
          description: draft.description,
          usp: draft.usp,
          price: draft.price,
          discount: draft.discount,
          brandName: draft.brandName,
        },
        stylePreset: {
          style: draft.style,
          palette: draft.palette,
          fontPair: draft.fontPair,
        },
      });

      toast.success("Проект создан");
      reset();
      router.push(`/projects/${response.item.id}/generate`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Не удалось создать проект");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthGuard>
      <AppShell>
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold">Новый проект</h1>
            <p className="text-sm text-foreground/65">Мастер шагов сохраняет прогресс автоматически</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 4].map((item) => (
              <Badge key={item} variant={step === item ? "default" : "secondary"}>
                Шаг {item}
              </Badge>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {step === 1 && "Параметры проекта"}
                {step === 2 && "Контент и ассеты"}
                {step === 3 && "Стиль и палитра"}
                {step === 4 && "Проверка перед генерацией"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Название товара, маркетплейс и формат карточки"}
                {step === 2 && "Добавьте фото, логотип и тексты"}
                {step === 3 && "Выберите визуальное направление"}
                {step === 4 && "Старт AI-генерации"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {step === 1 ? (
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 md:col-span-2">
                    <Label>Имя проекта</Label>
                    <Input
                      value={draft.name}
                      onChange={(event) => patchDraft({ name: event.target.value })}
                      placeholder="Наушники NoiseCancel Pro"
                    />
                    {errors.name ? <p className="text-xs text-red-400">{errors.name}</p> : null}
                  </div>
                  <div className="space-y-2">
                    <Label>Категория</Label>
                    <Input
                      value={draft.category}
                      onChange={(event) => patchDraft({ category: event.target.value })}
                      placeholder="Электроника"
                    />
                    {errors.category ? <p className="text-xs text-red-400">{errors.category}</p> : null}
                  </div>
                  <div className="space-y-2">
                    <Label>Маркетплейс</Label>
                    <Select
                      value={draft.marketplace}
                      onValueChange={(value) => patchDraft({ marketplace: value as typeof draft.marketplace })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {MARKETPLACE_OPTIONS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Формат</Label>
                    <Select value={draft.ratio} onValueChange={(value) => patchDraft({ ratio: value as typeof draft.ratio })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {RATIO_OPTIONS.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Язык</Label>
                    <Select
                      value={draft.language}
                      onValueChange={(value) => patchDraft({ language: value as typeof draft.language })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {languageOptions.map((item) => (
                          <SelectItem key={item.value} value={item.value}>
                            {item.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ) : null}

              {step === 2 ? (
                <div className="space-y-5">
                  <div className="grid gap-4 md:grid-cols-2">
                    <UploadZone
                      assets={imageAssets}
                      onChange={(items) => setTypeAssets("image", items)}
                      type="image"
                      title="Фото товара"
                    />
                    <UploadZone
                      assets={logoAssets}
                      onChange={(items) => setTypeAssets("logo", items)}
                      type="logo"
                      title="Логотип/брендовые элементы"
                    />
                  </div>
                  {errors.assets ? <p className="text-xs text-red-400">{errors.assets}</p> : null}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2 md:col-span-2">
                      <Label>Название на карточке</Label>
                      <Input
                        value={draft.title}
                        onChange={(event) => patchDraft({ title: event.target.value })}
                        placeholder="NoiseCancel Pro 2"
                      />
                      {errors.title ? <p className="text-xs text-red-400">{errors.title}</p> : null}
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>Описание</Label>
                      <Textarea
                        value={draft.description}
                        onChange={(event) => patchDraft({ description: event.target.value })}
                        placeholder="Беспроводные наушники с ANC и до 40 часов работы"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>УТП</Label>
                      <Input
                        value={draft.usp}
                        onChange={(event) => patchDraft({ usp: event.target.value })}
                        placeholder="Шумоподавление студийного класса"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Бренд</Label>
                      <Input
                        value={draft.brandName}
                        onChange={(event) => patchDraft({ brandName: event.target.value })}
                        placeholder="Nova Audio"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Цена</Label>
                      <Input
                        value={draft.price}
                        onChange={(event) => patchDraft({ price: event.target.value })}
                        placeholder="7 990 ₽"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Скидка</Label>
                      <Input
                        value={draft.discount}
                        onChange={(event) => patchDraft({ discount: event.target.value })}
                        placeholder="-20%"
                      />
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-5">
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {STYLE_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() =>
                          patchDraft({
                            style: preset.value as StyleKind,
                            palette: preset.palette,
                            fontPair: preset.fontPair,
                          })
                        }
                        className={`rounded-2xl border p-4 text-left transition ${
                          draft.style === preset.value
                            ? "border-accent bg-accent/10"
                            : "border-border bg-panel hover:border-accent/45"
                        }`}
                      >
                        <p className="font-medium">{preset.label}</p>
                        <p className="mt-1 text-xs text-foreground/65">{preset.description}</p>
                        <p className="mt-3 text-xs text-foreground/50">{preset.palette}</p>
                      </button>
                    ))}
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Палитра</Label>
                      <Input
                        value={draft.palette}
                        onChange={(event) => patchDraft({ palette: event.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Шрифтовая пара</Label>
                      <Input
                        value={draft.fontPair}
                        onChange={(event) => patchDraft({ fontPair: event.target.value })}
                      />
                    </div>
                  </div>
                </div>
              ) : null}

              {step === 4 ? (
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-2xl border border-border bg-muted/20 p-4">
                    <p className="text-sm font-medium">Параметры</p>
                    <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                      <li>Проект: {draft.name}</li>
                      <li>Категория: {draft.category}</li>
                      <li>Маркетплейс: {draft.marketplace.toUpperCase()}</li>
                      <li>Формат: {draft.ratio}</li>
                      <li>Язык: {draft.language.toUpperCase()}</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-border bg-muted/20 p-4">
                    <p className="text-sm font-medium">Контент</p>
                    <ul className="mt-3 space-y-2 text-sm text-foreground/70">
                      <li>Фото: {imageAssets.length}</li>
                      <li>Логотипы: {logoAssets.length}</li>
                      <li>Название: {draft.title}</li>
                      <li>УТП: {draft.usp || "—"}</li>
                      <li>Цена: {draft.price || "—"}</li>
                    </ul>
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-between border-t border-border pt-4">
                <Button variant="ghost" disabled={step === 1 || isSubmitting} onClick={prevStep}>
                  Назад
                </Button>
                {step < 4 ? (
                  <Button onClick={nextStep}>Далее</Button>
                ) : (
                  <Button onClick={submit} disabled={isSubmitting}>
                    {isSubmitting ? "Создание..." : "Запустить генерацию"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
