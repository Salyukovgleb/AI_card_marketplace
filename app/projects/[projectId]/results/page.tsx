"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Download, RefreshCcw } from "lucide-react";
import { getGenerationJobApi, getProjectApi } from "@/lib/api-client";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { EmptyState } from "@/components/domain/empty-state";
import { VariantPreview } from "@/components/domain/variant-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface ResultsPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default function ResultsPage({ params }: ResultsPageProps) {
  const searchParams = useSearchParams();
  const [projectId, setProjectId] = useState<string | null>(null);

  useEffect(() => {
    params.then((value) => setProjectId(value.projectId));
  }, [params]);

  const jobId = searchParams.get("jobId");

  const projectQuery = useQuery({
    queryKey: ["project", projectId],
    enabled: Boolean(projectId),
    queryFn: () => getProjectApi(String(projectId)),
  });

  const jobQuery = useQuery({
    queryKey: ["generation-job", jobId],
    enabled: Boolean(jobId),
    queryFn: () => getGenerationJobApi(String(jobId)),
  });

  const project = projectQuery.data?.item;
  const job = jobQuery.data?.item;

  const variants = useMemo(() => {
    if (!job || job.status !== "completed") {
      return [];
    }

    return job.variants;
  }, [job]);

  return (
    <AuthGuard>
      <AppShell>
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold">Галерея результатов</h1>
              <p className="mt-1 text-sm text-foreground/65">{project ? project.name : "Варианты карточек"}</p>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="secondary">
                <Link href={`/projects/${projectId}/generate`}>
                  <RefreshCcw className="h-4 w-4" />
                  Сгенерировать ещё
                </Link>
              </Button>
              <Button asChild>
                <a href="#download-links">
                  <Download className="h-4 w-4" />
                  Экспорт-пакет
                </a>
              </Button>
            </div>
          </div>

          {!jobId ? (
            <EmptyState
              title="Нет идентификатора генерации"
              description="Откройте страницу после генерации, чтобы увидеть варианты"
              action={
                <Button asChild>
                  <Link href={`/projects/${projectId}/generate`}>К генерации</Link>
                </Button>
              }
            />
          ) : null}

          {variants.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {variants.map((variant, index) => (
                <Card key={variant.id} className="overflow-hidden">
                  <CardContent className="space-y-3 p-4">
                    <div className="relative">
                      <VariantPreview state={variant.editableState} ratio={project?.ratio ?? "4:5"} />
                      <Badge className="absolute left-3 top-3">Вариант {index + 1}</Badge>
                    </div>
                    <div className="rounded-xl border border-border/70 bg-muted/20 p-3 text-xs text-foreground/65">
                      Вот как карточка будет выглядеть на маркетплейсе
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button asChild variant="secondary" size="sm">
                        <Link href={`/projects/${variant.projectId}/editor/${variant.id}`}>Открыть в редакторе</Link>
                      </Button>
                      <Button asChild size="sm">
                        <a href={variant.previewUrl} download={`variant-${index + 1}.jpg`}>
                          Скачать
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : jobId ? (
            <Card>
              <CardHeader>
                <CardTitle>Генерация ещё не завершена</CardTitle>
                <CardDescription>Дождитесь окончания обработки или вернитесь к экрану генерации</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <Link href={`/projects/${projectId}/generate`}>Открыть прогресс</Link>
                </Button>
              </CardContent>
            </Card>
          ) : null}

          {variants.length > 0 ? (
            <Card id="download-links">
              <CardHeader>
                <CardTitle>Скачать всё (MVP)</CardTitle>
                <CardDescription>В MVP это набор прямых ссылок на все варианты</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {variants.map((variant, index) => (
                  <a
                    key={variant.id}
                    href={variant.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg border border-border px-3 py-2 text-foreground/80 transition hover:bg-muted/40"
                  >
                    Скачать вариант {index + 1}
                  </a>
                ))}
              </CardContent>
            </Card>
          ) : null}
        </div>
      </AppShell>
    </AuthGuard>
  );
}
