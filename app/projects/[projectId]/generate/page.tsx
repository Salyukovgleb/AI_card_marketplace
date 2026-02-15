"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowRight, Loader2, RefreshCcw } from "lucide-react";
import { getGenerationJobApi, getProjectApi, startGenerationApi } from "@/lib/api-client";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { VariantPreview } from "@/components/domain/variant-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";

interface GeneratePageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export default function GeneratePage({ params }: GeneratePageProps) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [jobId, setJobId] = useState<string | null>(null);

  useEffect(() => {
    params.then((value) => setProjectId(value.projectId));
  }, [params]);

  const projectQuery = useQuery({
    queryKey: ["project", projectId],
    enabled: Boolean(projectId),
    queryFn: () => getProjectApi(String(projectId)),
  });

  const startMutation = useMutation({
    mutationFn: startGenerationApi,
    onSuccess: (data) => setJobId(data.jobId),
    onError: (error) => toast.error(error instanceof Error ? error.message : "Ошибка запуска"),
  });

  useEffect(() => {
    if (!projectId || jobId || startMutation.isPending) {
      return;
    }

    startMutation.mutate({ projectId });
  }, [jobId, projectId, startMutation]);

  const jobQuery = useQuery({
    queryKey: ["generation-job", jobId],
    enabled: Boolean(jobId),
    queryFn: () => getGenerationJobApi(String(jobId)),
    refetchInterval: (query) => {
      const status = query.state.data?.item.status;
      return status === "completed" || status === "failed" ? false : 900;
    },
  });

  const project = projectQuery.data?.item;
  const job = jobQuery.data?.item;

  return (
    <AuthGuard>
      <AppShell>
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold">Генерация карточек</h1>
            <p className="text-sm text-foreground/65">
              {project ? `Проект: ${project.name}` : "Подготавливаем проект"}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                {job?.status === "completed" ? "Готово" : "AI работает"}
                {(startMutation.isPending || jobQuery.isFetching) && job?.status !== "completed" ? (
                  <Loader2 className="h-4 w-4 animate-spin text-accent" />
                ) : null}
              </CardTitle>
              <CardDescription>
                Подготовка данных → Создание концептов → Рендер → Пост-обработка
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={job?.progress ?? 0} />
              <div className="flex items-center justify-between text-sm text-foreground/65">
                <span>Прогресс</span>
                <span>{job?.progress ?? 0}%</span>
              </div>

              <div className="grid gap-2 md:grid-cols-2">
                {(job?.steps ?? []).map((step) => (
                  <div
                    key={step.key}
                    className={`rounded-xl border p-3 text-sm ${
                      step.done ? "border-accent/40 bg-accent/10" : "border-border bg-muted/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{step.label}</span>
                      <Badge variant={step.done ? "success" : "secondary"}>
                        {step.done ? "готово" : "в работе"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              {job?.status !== "completed" ? (
                <p className="text-sm text-foreground/60">Обычно генерация занимает 10–15 секунд в MVP-режиме.</p>
              ) : null}
            </CardContent>
          </Card>

          {job?.status === "completed" ? (
            <Card>
              <CardHeader>
                <CardTitle>Варианты готовы</CardTitle>
                <CardDescription>Выберите карточку для детальной правки</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {job.variants.map((variant) => (
                    <div key={variant.id} className="space-y-2">
                      <VariantPreview state={variant.editableState} ratio={project?.ratio ?? "4:5"} />
                      <Button asChild variant="secondary" className="w-full">
                        <Link href={`/projects/${variant.projectId}/editor/${variant.id}`}>
                          Открыть в редакторе
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button asChild>
                    <Link href={`/projects/${projectId}/results?jobId=${job.id}`}>
                      Перейти в галерею
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setJobId(null);
                      if (projectId) {
                        startMutation.mutate({ projectId });
                      }
                    }}
                  >
                    <RefreshCcw className="h-4 w-4" />
                    Сгенерировать ещё
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : null}

          {!project && projectQuery.isLoading ? <Skeleton className="h-24 rounded-2xl" /> : null}
        </div>
      </AppShell>
    </AuthGuard>
  );
}
