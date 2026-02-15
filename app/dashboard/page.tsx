"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Search } from "lucide-react";
import { listProjectsApi } from "@/lib/api-client";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { EmptyState } from "@/components/domain/empty-state";
import { ProjectCard } from "@/components/domain/project-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const [marketplace, setMarketplace] = useState("all");
  const [view, setView] = useState("grid");
  const projectsQuery = useQuery({
    queryKey: ["projects"],
    queryFn: listProjectsApi,
  });

  const filtered = useMemo(() => {
    const items = projectsQuery.data?.items ?? [];

    return items.filter((item) => {
      const matchQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.fields.title.toLowerCase().includes(query.toLowerCase());
      const matchMarketplace = marketplace === "all" || item.marketplace === marketplace;
      return matchQuery && matchMarketplace;
    });
  }, [projectsQuery.data?.items, marketplace, query]);

  return (
    <AuthGuard>
      <AppShell>
        <div className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold">Проекты</h1>
              <p className="mt-1 text-sm text-foreground/65">Создавайте и управляйте карточками товаров</p>
            </div>
            <Button asChild>
              <Link href="/projects/new">
                <Plus className="h-4 w-4" />
                Новый проект
              </Link>
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Фильтры</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-foreground/45" />
                <Input
                  className="pl-9"
                  placeholder="Поиск по проектам"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
              <Select value={marketplace} onValueChange={setMarketplace}>
                <SelectTrigger>
                  <SelectValue placeholder="Маркетплейс" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все</SelectItem>
                  <SelectItem value="wb">Wildberries</SelectItem>
                  <SelectItem value="ozon">Ozon</SelectItem>
                  <SelectItem value="avito">Avito</SelectItem>
                  <SelectItem value="shopify">Shopify</SelectItem>
                  <SelectItem value="universal">Универсальный</SelectItem>
                </SelectContent>
              </Select>
              <Tabs value={view} onValueChange={setView}>
                <TabsList className="w-full">
                  <TabsTrigger className="w-full" value="grid">
                    Плитка
                  </TabsTrigger>
                  <TabsTrigger className="w-full" value="table">
                    Таблица
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {projectsQuery.isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <Skeleton key={index} className="h-44 rounded-2xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState
              title="Пока нет проектов"
              description="Создайте первый проект, загрузите исходники товара и запустите AI-генерацию"
              action={
                <Button asChild>
                  <Link href="/projects/new">Создать проект</Link>
                </Button>
              }
            />
          ) : view === "grid" ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((item) => (
                <ProjectCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Проект</TableHead>
                      <TableHead>Категория</TableHead>
                      <TableHead>Маркетплейс</TableHead>
                      <TableHead>Формат</TableHead>
                      <TableHead>Дата</TableHead>
                      <TableHead className="text-right">Действие</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div className="font-medium">{item.name}</div>
                          <div className="text-xs text-foreground/55">{item.fields.title}</div>
                        </TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>{item.marketplace.toUpperCase()}</TableCell>
                        <TableCell>{item.ratio}</TableCell>
                        <TableCell>{formatDate(item.createdAt)}</TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="secondary" size="sm">
                            <Link href={`/projects/${item.id}/generate`}>Открыть</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </div>
      </AppShell>
    </AuthGuard>
  );
}
