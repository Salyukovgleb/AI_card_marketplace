"use client";

import { useMemo } from "react";
import { Rnd } from "react-rnd";
import type { EditableState, EditorElement, Ratio } from "@/lib/types";
import { cn } from "@/lib/utils";

interface EditorCanvasProps {
  ratio: Ratio;
  state: EditableState;
  zoom: number;
  selectedElementId: string | null;
  canvasRef: React.RefObject<HTMLDivElement | null>;
  onSelectElement: (id: string | null) => void;
  onElementChange: (id: string, patch: Partial<EditorElement>) => void;
  onElementPropsChange: (id: string, props: Record<string, unknown>) => void;
}

function getSize(ratio: Ratio) {
  if (ratio === "4:5") {
    return { width: 540, height: 675 };
  }

  if (ratio === "16:9") {
    return { width: 640, height: 360 };
  }

  return { width: 560, height: 560 };
}

export function EditorCanvas({
  ratio,
  state,
  zoom,
  selectedElementId,
  canvasRef,
  onSelectElement,
  onElementChange,
  onElementPropsChange,
}: EditorCanvasProps) {
  const size = useMemo(() => getSize(ratio), [ratio]);

  return (
    <div className="flex h-[calc(100vh-180px)] items-center justify-center overflow-auto rounded-2xl border border-border bg-[#0a0e12]/60 p-6">
      <div style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}>
        <div
          ref={canvasRef}
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
          style={{
            width: size.width,
            height: size.height,
            background: state.background.value,
          }}
          onMouseDown={() => onSelectElement(null)}
        >
          {state.safeAreaEnabled ? (
            <div className="pointer-events-none absolute inset-[6%] rounded-xl border border-dashed border-white/45" />
          ) : null}

          {state.elements
            .slice()
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((element) => (
              <Rnd
                key={element.id}
                bounds="parent"
                size={{ width: element.w, height: element.h }}
                position={{ x: element.x, y: element.y }}
                onDragStop={(_, data) => {
                  onElementChange(element.id, { x: data.x, y: data.y });
                }}
                onResizeStop={(_, __, ref, ___, position) => {
                  onElementChange(element.id, {
                    x: position.x,
                    y: position.y,
                    w: parseFloat(ref.style.width),
                    h: parseFloat(ref.style.height),
                  });
                }}
                onMouseDown={(event) => {
                  event.stopPropagation();
                  onSelectElement(element.id);
                }}
                style={{
                  zIndex: element.zIndex,
                  opacity: element.opacity,
                  transform: `rotate(${element.rotation}deg)`,
                }}
                enableUserSelectHack={false}
              >
                <div
                  className={cn(
                    "h-full w-full",
                    selectedElementId === element.id && "outline-2 outline-accent/80 outline-dashed",
                  )}
                >
                  {element.type === "image" ? (
                    <img
                      src={element.props.src}
                      alt="element"
                      draggable={false}
                      className="h-full w-full select-none"
                      style={{
                        borderRadius: `${element.props.borderRadius}px`,
                        objectFit: element.props.objectFit,
                        boxShadow: element.props.shadow,
                      }}
                    />
                  ) : null}

                  {element.type === "shape" ? (
                    <div
                      className="h-full w-full"
                      style={{
                        background: element.props.fill,
                        borderRadius: `${element.props.borderRadius}px`,
                        border: `${element.props.borderWidth}px solid ${element.props.borderColor}`,
                        boxShadow: element.props.shadow,
                      }}
                    />
                  ) : null}

                  {element.type === "text" ? (
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(event) => {
                        onElementPropsChange(element.id, { text: event.currentTarget.textContent || "" });
                      }}
                      style={{
                        height: "100%",
                        width: "100%",
                        color: element.props.color,
                        fontFamily: element.props.fontFamily,
                        fontSize: `${element.props.fontSize}px`,
                        fontWeight: element.props.fontWeight,
                        letterSpacing: `${element.props.letterSpacing}px`,
                        lineHeight: element.props.lineHeight,
                        textAlign: element.props.align,
                        cursor: "text",
                      }}
                    >
                      {element.props.text}
                    </div>
                  ) : null}
                </div>
              </Rnd>
            ))}
        </div>
      </div>
    </div>
  );
}
