"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, Save } from "lucide-react";
import { getPromptApi, upsertPromptApi } from "@/lib/api-client";
import { promptPreviewDataSchema, promptTemplateSchema } from "@/lib/schemas";
import { renderPrompt } from "@/lib/prompt";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

interface PromptBuilderPageProps {
  params: Promise<{
    promptId: string;
  }>;
}

const defaultForm = {
  name: "",
  marketplace: "wb",
  ratio: "4:5",
  language: "ru",
  systemPrompt: "",
  userPromptTemplate: "",
  negativePrompt: "",
  variablesSchemaText: '{\n  "title": "string",\n  "description": "string",\n  "usp": "string",\n  "price": "string",\n  "brandName": "string"\n}',
  enabled: true,
};

const defaultPreview = {
  title: "Смарт-термос Nova Heat",
  description: "Держит тепло 12 часов, холод 24 часа",
  usp: "Нержавеющая сталь + anti-leak крышка",
  price: "2 490 ₽",
  brandName: "Nova Home",
};

export default function PromptBuilderPage({ params }: PromptBuilderPageProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [promptId, setPromptId] = useState<string | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [previewInputText, setPreviewInputText] = useState(JSON.stringify(defaultPreview, null, 2));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    params.then((value) => setPromptId(value.promptId));
  }, [params]);

  const promptQuery = useQuery({
    queryKey: ["prompt", promptId],
    enabled: Boolean(promptId && promptId !== "new"),
    queryFn: () => getPromptApi(String(promptId)),
  });

  useEffect(() => {
    if (!promptQuery.data?.item) {
      return;
    }

    const item = promptQuery.data.item;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({
      name: item.name,
      marketplace: item.marketplace,
      ratio: item.ratio,
      language: item.language,
      systemPrompt: item.systemPrompt,
      userPromptTemplate: item.userPromptTemplate,
      negativePrompt: item.negativePrompt || "",
      variablesSchemaText: JSON.stringify(item.variablesSchema, null, 2),
      enabled: item.enabled,
    });
  }, [promptQuery.data?.item]);

  const mutation = useMutation({
    mutationFn: upsertPromptApi,
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: ["prompts"] });
      await queryClient.invalidateQueries({ queryKey: ["prompt", result.item.id] });
      toast.success("Шаблон сохранён");
      router.push(`/admin/prompts/${result.item.id}`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : "Ошибка сохранения");
    },
  });

  const previewResult = useMemo(() => {
    try {
      const parsedPreview = promptPreviewDataSchema.parse(JSON.parse(previewInputText));
      const rendered = renderPrompt(form.userPromptTemplate, parsedPreview);
      return rendered;
    } catch {
      return "Некорректные тестовые данные";
    }
  }, [form.userPromptTemplate, previewInputText]);

  const onSave = () => {
    setError(null);

    let variablesSchema: Record<string, unknown>;

    try {
      variablesSchema = JSON.parse(form.variablesSchemaText) as Record<string, unknown>;
    } catch {
      setError("Схема переменных должна быть валидным JSON");
      return;
    }

    const validated = promptTemplateSchema.safeParse({
      id: promptId === "new" ? undefined : promptId,
      name: form.name,
      marketplace: form.marketplace,
      ratio: form.ratio,
      language: form.language,
      systemPrompt: form.systemPrompt,
      userPromptTemplate: form.userPromptTemplate,
      negativePrompt: form.negativePrompt,
      variablesSchema,
      enabled: form.enabled,
    });

    if (!validated.success) {
      setError(validated.error.issues[0]?.message || "Проверьте форму");
      return;
    }

    mutation.mutate(validated.data);
  };

  return (
    <AuthGuard allow={["admin"]}>
      <AppShell>
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button asChild variant="ghost">
              <Link href="/admin/prompts">
                <ArrowLeft className="h-4 w-4" />
                К списку
              </Link>
            </Button>
            <Button onClick={onSave} disabled={mutation.isPending}>
              <Save className="h-4 w-4" />
              {mutation.isPending ? "Сохранение..." : "Сохранить"}
            </Button>
          </div>

          <div>
            <h1 className="text-3xl font-semibold">Конструктор промптов</h1>
            <p className="mt-1 text-sm text-foreground/65">Поля шаблона, Zod-схема и версии</p>
          </div>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_380px]">
            <Card>
              <CardHeader>
                <CardTitle>Шаблон</CardTitle>
                <CardDescription>Поля для генерации промпта</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Название</Label>
                  <Input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Маркетплейс</Label>
                    <Select
                      value={form.marketplace}
                      onValueChange={(value) => setForm((prev) => ({ ...prev, marketplace: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="wb">WB</SelectItem>
                        <SelectItem value="ozon">Ozon</SelectItem>
                        <SelectItem value="avito">Avito</SelectItem>
                        <SelectItem value="shopify">Shopify</SelectItem>
                        <SelectItem value="universal">Универсальный</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Формат</Label>
                    <Select value={form.ratio} onValueChange={(value) => setForm((prev) => ({ ...prev, ratio: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1:1">1:1</SelectItem>
                        <SelectItem value="4:5">4:5</SelectItem>
                        <SelectItem value="16:9">16:9</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Язык</Label>
                    <Select
                      value={form.language}
                      onValueChange={(value) => setForm((prev) => ({ ...prev, language: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ru">Русский</SelectItem>
                        <SelectItem value="en">Английский</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Системный промпт</Label>
                  <Textarea
                    value={form.systemPrompt}
                    onChange={(event) => setForm((prev) => ({ ...prev, systemPrompt: event.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Шаблон пользовательского промпта</Label>
                  <Textarea
                    value={form.userPromptTemplate}
                    onChange={(event) => setForm((prev) => ({ ...prev, userPromptTemplate: event.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Негативный промпт</Label>
                  <Textarea
                    value={form.negativePrompt}
                    onChange={(event) => setForm((prev) => ({ ...prev, negativePrompt: event.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Схема переменных (JSON)</Label>
                  <Textarea
                    value={form.variablesSchemaText}
                    onChange={(event) => setForm((prev) => ({ ...prev, variablesSchemaText: event.target.value }))}
                    className="min-h-[140px] font-mono text-xs"
                  />
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/20 p-3">
                  <Switch
                    checked={form.enabled}
                    onCheckedChange={(value) => setForm((prev) => ({ ...prev, enabled: value }))}
                  />
                  <p className="text-sm">Активен</p>
                </div>

                {error ? <p className="text-sm text-red-400">{error}</p> : null}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Предпросмотр</CardTitle>
                <CardDescription>Подстановка тестовых данных в `userPromptTemplate`</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <Label>Тестовые данные (JSON)</Label>
                  <Textarea
                    value={previewInputText}
                    onChange={(event) => setPreviewInputText(event.target.value)}
                    className="min-h-[160px] font-mono text-xs"
                  />
                </div>
                <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
                  <p className="text-xs uppercase tracking-[0.08em] text-foreground/55">Итоговый промпт</p>
                  <p className="whitespace-pre-wrap text-sm text-foreground/85">{previewResult}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
