"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { EditableState, EditorElement } from "@/lib/types";

interface EditorRightPanelProps {
  state: EditableState;
  selectedElement: EditorElement | null;
  onUpdateElement: (id: string, patch: Partial<EditorElement>) => void;
  onUpdateElementProps: (id: string, props: Record<string, unknown>) => void;
  onBackgroundChange: (value: string, type?: "solid" | "gradient") => void;
}

export function EditorRightPanel({
  state,
  selectedElement,
  onUpdateElement,
  onUpdateElementProps,
  onBackgroundChange,
}: EditorRightPanelProps) {
  return (
    <Card className="h-[calc(100vh-170px)] overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Параметры</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 overflow-y-auto pb-6">
        <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
          <Label>Фон канваса</Label>
          <Input
            value={state.background.value}
            onChange={(event) => onBackgroundChange(event.target.value, state.background.type)}
          />
          <Select
            value={state.background.type}
            onValueChange={(value) => onBackgroundChange(state.background.value, value as "solid" | "gradient")}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="solid">Сплошной</SelectItem>
              <SelectItem value="gradient">Градиент</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {!selectedElement ? (
          <div className="rounded-xl border border-dashed border-border p-4 text-sm text-foreground/60">
            Выберите объект на канвасе, чтобы изменить его параметры.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/20 p-3">
              <div className="space-y-1">
                <Label>X</Label>
                <Input
                  value={Math.round(selectedElement.x)}
                  onChange={(event) => onUpdateElement(selectedElement.id, { x: Number(event.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>Y</Label>
                <Input
                  value={Math.round(selectedElement.y)}
                  onChange={(event) => onUpdateElement(selectedElement.id, { y: Number(event.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>W</Label>
                <Input
                  value={Math.round(selectedElement.w)}
                  onChange={(event) => onUpdateElement(selectedElement.id, { w: Number(event.target.value) })}
                />
              </div>
              <div className="space-y-1">
                <Label>H</Label>
                <Input
                  value={Math.round(selectedElement.h)}
                  onChange={(event) => onUpdateElement(selectedElement.id, { h: Number(event.target.value) })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-muted/20 p-3">
              <div className="space-y-1">
                <Label>Поворот</Label>
                <Input
                  value={selectedElement.rotation}
                  onChange={(event) =>
                    onUpdateElement(selectedElement.id, {
                      rotation: Number(event.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-1">
                <Label>Непрозрачность</Label>
                <Input
                  value={selectedElement.opacity}
                  onChange={(event) =>
                    onUpdateElement(selectedElement.id, {
                      opacity: Number(event.target.value),
                    })
                  }
                />
              </div>
            </div>

            {selectedElement.type === "text" ? (
              <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
                <Label>Текст</Label>
                <Input
                  value={selectedElement.props.text}
                  onChange={(event) => onUpdateElementProps(selectedElement.id, { text: event.target.value })}
                />
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label>Цвет</Label>
                    <Input
                      value={selectedElement.props.color}
                      onChange={(event) => onUpdateElementProps(selectedElement.id, { color: event.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Размер шрифта</Label>
                    <Input
                      value={selectedElement.props.fontSize}
                      onChange={(event) => onUpdateElementProps(selectedElement.id, { fontSize: Number(event.target.value) })}
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {selectedElement.type === "shape" ? (
              <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
                <Label>Заливка</Label>
                <Input
                  value={selectedElement.props.fill}
                  onChange={(event) => onUpdateElementProps(selectedElement.id, { fill: event.target.value })}
                />
                <Label>Скругление</Label>
                <Input
                  value={selectedElement.props.borderRadius}
                  onChange={(event) =>
                    onUpdateElementProps(selectedElement.id, {
                      borderRadius: Number(event.target.value),
                    })
                  }
                />
              </div>
            ) : null}

            {selectedElement.type === "image" ? (
              <div className="space-y-2 rounded-xl border border-border bg-muted/20 p-3">
                <Label>Ссылка на изображение</Label>
                <Input
                  value={selectedElement.props.src}
                  onChange={(event) => onUpdateElementProps(selectedElement.id, { src: event.target.value })}
                />
                <Label>Режим вписывания</Label>
                <Select
                  value={selectedElement.props.objectFit}
                  onValueChange={(value) =>
                    onUpdateElementProps(selectedElement.id, {
                      objectFit: value,
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cover">обрезка</SelectItem>
                    <SelectItem value="contain">вместить</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ) : null}
          </>
        )}
      </CardContent>
    </Card>
  );
}
