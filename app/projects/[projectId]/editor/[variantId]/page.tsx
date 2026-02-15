"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { toJpeg, toPng } from "html-to-image";
import { toast } from "sonner";
import { ArrowLeft, Download } from "lucide-react";
import { getProjectApi, getVariantApi } from "@/lib/api-client";
import { downloadFile } from "@/lib/utils";
import { AppShell } from "@/components/layout/app-shell";
import { AuthGuard } from "@/components/domain/auth-guard";
import { EditorCanvas } from "@/components/domain/editor/editor-canvas";
import { EditorLeftPanel } from "@/components/domain/editor/editor-left-panel";
import { EditorRightPanel } from "@/components/domain/editor/editor-right-panel";
import { EditorTopBar } from "@/components/domain/editor/editor-top-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useEditorStore } from "@/store/use-editor-store";

interface EditorPageProps {
  params: Promise<{
    projectId: string;
    variantId: string;
  }>;
}

export default function EditorPage({ params }: EditorPageProps) {
  const [projectId, setProjectId] = useState<string | null>(null);
  const [variantId, setVariantId] = useState<string | null>(null);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<"png" | "jpg">("png");
  const [quality, setQuality] = useState("0.92");
  const [filename, setFilename] = useState("card-export");
  const canvasRef = useRef<HTMLDivElement>(null);

  const initSession = useEditorStore((state) => state.initSession);
  const sessions = useEditorStore((state) => state.sessions);
  const selectElement = useEditorStore((state) => state.selectElement);
  const setZoom = useEditorStore((state) => state.setZoom);
  const updateElement = useEditorStore((state) => state.updateElement);
  const updateElementProps = useEditorStore((state) => state.updateElementProps);
  const reorderElement = useEditorStore((state) => state.reorderElement);
  const removeElement = useEditorStore((state) => state.removeElement);
  const setSafeArea = useEditorStore((state) => state.setSafeArea);
  const setBackground = useEditorStore((state) => state.setBackground);
  const applyPreset = useEditorStore((state) => state.applyPreset);
  const undo = useEditorStore((state) => state.undo);
  const redo = useEditorStore((state) => state.redo);

  useEffect(() => {
    params.then((value) => {
      setProjectId(value.projectId);
      setVariantId(value.variantId);
    });
  }, [params]);

  const projectQuery = useQuery({
    queryKey: ["project", projectId],
    enabled: Boolean(projectId),
    queryFn: () => getProjectApi(String(projectId)),
  });

  const variantQuery = useQuery({
    queryKey: ["variant", projectId, variantId],
    enabled: Boolean(projectId && variantId),
    queryFn: () => getVariantApi(String(projectId), String(variantId)),
  });

  useEffect(() => {
    if (!variantId || !variantQuery.data?.item) {
      return;
    }

    initSession(variantId, variantQuery.data.item.editableState);
  }, [initSession, variantId, variantQuery.data?.item]);

  const session = variantId ? sessions[variantId] : null;
  const state = session?.present ?? null;
  const selectedElement = state && session?.selectedElementId
    ? state.elements.find((item) => item.id === session.selectedElementId) ?? null
    : null;

  const handleExport = async () => {
    if (!canvasRef.current) {
      return;
    }

    try {
      const parsedQuality = Math.max(0.2, Math.min(1, Number(quality) || 0.92));
      const dataUrl =
        exportFormat === "png"
          ? await toPng(canvasRef.current, {
              cacheBust: true,
              pixelRatio: 2,
            })
          : await toJpeg(canvasRef.current, {
              cacheBust: true,
              pixelRatio: 2,
              quality: parsedQuality,
            });

      downloadFile(dataUrl, `${filename || "card-export"}.${exportFormat}`);
      toast.success("Файл экспортирован");
      setExportDialogOpen(false);
    } catch {
      toast.error("Не удалось выполнить экспорт");
    }
  };

  if (!projectId || !variantId) {
    return <Skeleton className="mx-auto mt-10 h-40 w-[90%]" />;
  }

  if (projectQuery.isLoading || variantQuery.isLoading || !projectQuery.data || !state || !session) {
    return (
      <AuthGuard>
        <AppShell>
          <Skeleton className="h-[70vh] rounded-2xl" />
        </AppShell>
      </AuthGuard>
    );
  }

  const project = projectQuery.data.item;
  const canUndo = session.past.length > 0;
  const canRedo = session.future.length > 0;

  return (
    <AuthGuard>
      <AppShell>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Button asChild variant="ghost" size="sm">
              <Link href={`/projects/${projectId}/results`}>
                <ArrowLeft className="h-4 w-4" />
                Назад к результатам
              </Link>
            </Button>
            <Dialog open={exportDialogOpen} onOpenChange={setExportDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary">
                  <Download className="h-4 w-4" />
                  Параметры экспорта
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Экспорт</DialogTitle>
                  <DialogDescription>PNG/JPG, качество, имя файла</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label>Формат</Label>
                    <Select value={exportFormat} onValueChange={(value) => setExportFormat(value as "png" | "jpg")}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="png">PNG</SelectItem>
                        <SelectItem value="jpg">JPG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Качество JPG (0.2 - 1)</Label>
                    <Input value={quality} onChange={(event) => setQuality(event.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label>Имя файла</Label>
                    <Input value={filename} onChange={(event) => setFilename(event.target.value)} />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="secondary" onClick={() => setExportDialogOpen(false)}>
                    Отмена
                  </Button>
                  <Button onClick={handleExport}>Экспортировать</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <EditorTopBar
            zoom={session.zoom}
            canUndo={canUndo}
            canRedo={canRedo}
            safeAreaEnabled={state.safeAreaEnabled}
            onUndo={() => undo(variantId)}
            onRedo={() => redo(variantId)}
            onZoomChange={(value) => setZoom(variantId, value)}
            onSafeAreaToggle={(value) => setSafeArea(variantId, value)}
            onExport={() => setExportDialogOpen(true)}
            onApplyPreset={(preset) => applyPreset(variantId, preset)}
          />

          <div className="grid gap-4 xl:grid-cols-[260px_minmax(0,1fr)_300px]">
            <EditorLeftPanel
              elements={state.elements}
              selectedElementId={session.selectedElementId}
              onSelect={(id) => selectElement(variantId, id)}
              onDelete={(id) => removeElement(variantId, id)}
              onBringToFront={(id) => {
                const max = state.elements.reduce((acc, item) => Math.max(acc, item.zIndex), 1);
                reorderElement(variantId, id, max + 1);
              }}
            />

            <EditorCanvas
              ratio={project.ratio}
              state={state}
              zoom={session.zoom}
              canvasRef={canvasRef}
              selectedElementId={session.selectedElementId}
              onSelectElement={(id) => selectElement(variantId, id)}
              onElementChange={(id, patch) => updateElement(variantId, id, patch)}
              onElementPropsChange={(id, props) => updateElementProps(variantId, id, props)}
            />

            <EditorRightPanel
              state={state}
              selectedElement={selectedElement}
              onUpdateElement={(id, patch) => updateElement(variantId, id, patch)}
              onUpdateElementProps={(id, props) => updateElementProps(variantId, id, props)}
              onBackgroundChange={(value, type) => setBackground(variantId, value, type)}
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Версия</CardTitle>
              <CardDescription>В MVP доступна одна активная версия</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-foreground/65">
              Текущая версия: v1. В следующих итерациях сюда можно подключить полноценное хранилище версий.
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </AuthGuard>
  );
}
