"use client";

import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { listPromptsApi, upsertPromptApi } from "@/lib/api-client";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";

export default function PromptsPage() {
  const queryClient = useQueryClient();

  const promptsQuery = useQuery({
    queryKey: ["prompts"],
    queryFn: listPromptsApi,
  });

  const toggleMutation = useMutation({
    mutationFn: upsertPromptApi,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["prompts"] });
      toast.success("Шаблон обновлён");
    },
    onError: () => toast.error("Не удалось обновить шаблон"),
  });

  return (
    <AuthGuard allow={["admin"]}>
      <AppShell>
        <div className="space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-semibold">Шаблоны промптов</h1>
              <p className="mt-1 text-sm text-foreground/65">Управление шаблонами генерации</p>
            </div>
            <Button asChild>
              <Link href="/admin/prompts/new">
                <Plus className="h-4 w-4" />
                Новый шаблон
              </Link>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Список шаблонов</CardTitle>
              <CardDescription>Версионирование и включение/выключение</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Название</TableHead>
                    <TableHead>Маркетплейс</TableHead>
                    <TableHead>Формат</TableHead>
                    <TableHead>Язык</TableHead>
                    <TableHead>Версия</TableHead>
                    <TableHead>Обновлено</TableHead>
                    <TableHead>Активен</TableHead>
                    <TableHead className="text-right">Действие</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(promptsQuery.data?.items ?? []).map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.marketplace.toUpperCase()}</TableCell>
                      <TableCell>{item.ratio}</TableCell>
                      <TableCell>{item.language.toUpperCase()}</TableCell>
                      <TableCell>v{item.version}</TableCell>
                      <TableCell>{formatDate(item.updatedAt)}</TableCell>
                      <TableCell>
                        <Switch
                          checked={item.enabled}
                          onCheckedChange={(value) =>
                            toggleMutation.mutate({
                              ...item,
                              enabled: value,
                            })
                          }
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button asChild variant="secondary" size="sm">
                          <Link href={`/admin/prompts/${item.id}`}>Открыть</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
