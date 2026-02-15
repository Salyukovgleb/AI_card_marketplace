"use client";

import { Layers, Shapes, Type } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { EditorElement } from "@/lib/types";

interface EditorLeftPanelProps {
  elements: EditorElement[];
  selectedElementId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onBringToFront: (id: string) => void;
}

export function EditorLeftPanel({
  elements,
  selectedElementId,
  onSelect,
  onDelete,
  onBringToFront,
}: EditorLeftPanelProps) {
  const sorted = [...elements].sort((a, b) => b.zIndex - a.zIndex);

  return (
    <Card className="h-[calc(100vh-170px)]">
      <CardContent className="p-3">
        <Tabs defaultValue="layers" className="h-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="layers">
              <Layers className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="text">
              <Type className="h-4 w-4" />
            </TabsTrigger>
            <TabsTrigger value="elements">
              <Shapes className="h-4 w-4" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="layers">
            <ScrollArea className="h-[calc(100vh-260px)] pr-2">
              <div className="space-y-2">
                {sorted.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-2 ${
                      selectedElementId === item.id ? "border-accent bg-accent/10" : "border-border bg-muted/20"
                    }`}
                  >
                    <button className="w-full text-left" onClick={() => onSelect(item.id)}>
                      <p className="text-sm font-medium capitalize">{item.type}</p>
                      <p className="text-xs text-foreground/60">слой: {item.zIndex}</p>
                    </button>
                    <div className="mt-2 flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => onBringToFront(item.id)}>
                        Наверх
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onDelete(item.id)}>
                        Удалить
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="text" className="space-y-2">
            <Badge variant="secondary">Шаблоны</Badge>
            <div className="space-y-2 text-sm text-foreground/70">
              <div className="rounded-xl border border-border bg-muted/20 p-3">Заголовок + подзаголовок + кнопка</div>
              <div className="rounded-xl border border-border bg-muted/20 p-3">Блок преимуществ (3 пункта)</div>
            </div>
          </TabsContent>

          <TabsContent value="elements" className="space-y-2 text-sm text-foreground/70">
            <div className="rounded-xl border border-border bg-muted/20 p-3">Элементы: формы, линии, бейджи</div>
            <div className="rounded-xl border border-border bg-muted/20 p-3">Загрузки: изображения проекта</div>
            <div className="rounded-xl border border-border bg-muted/20 p-3">Бренд-кит: логотипы и фирменные цвета</div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
