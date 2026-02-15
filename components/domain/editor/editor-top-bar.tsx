"use client";

import { AlignCenter, Download, Redo2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface EditorTopBarProps {
  zoom: number;
  canUndo: boolean;
  canRedo: boolean;
  safeAreaEnabled: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onZoomChange: (zoom: number) => void;
  onExport: () => void;
  onSafeAreaToggle: (value: boolean) => void;
  onApplyPreset: (preset: "premium" | "autoAlign" | "contrast") => void;
}

export function EditorTopBar({
  zoom,
  canUndo,
  canRedo,
  safeAreaEnabled,
  onUndo,
  onRedo,
  onZoomChange,
  onExport,
  onSafeAreaToggle,
  onApplyPreset,
}: EditorTopBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-panel/80 p-2">
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" onClick={onUndo} disabled={!canUndo}>
              <Undo2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Отменить</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary" size="icon" onClick={onRedo} disabled={!canRedo}>
              <Redo2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Повторить</TooltipContent>
        </Tooltip>
        <div className="mx-1 h-6 w-px bg-border" />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onZoomChange(Math.max(0.5, Number((zoom - 0.1).toFixed(2))))}
        >
          -
        </Button>
        <span className="w-14 text-center text-sm text-foreground/65">{Math.round(zoom * 100)}%</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onZoomChange(Math.min(1.8, Number((zoom + 0.1).toFixed(2))))}
        >
          +
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 rounded-xl border border-border px-3 py-1.5 text-sm">
          <span className="text-foreground/65">Безопасная зона</span>
          <Switch checked={safeAreaEnabled} onCheckedChange={onSafeAreaToggle} />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="sm">
              <AlignCenter className="h-4 w-4" />
              Быстрые пресеты
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => onApplyPreset("premium")}>Применить премиум-пресет</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onApplyPreset("autoAlign")}>Автовыравнивание</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onApplyPreset("contrast")}>Усилить контраст</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button onClick={onExport}>
          <Download className="h-4 w-4" />
          Экспорт
        </Button>
      </div>
    </div>
  );
}
