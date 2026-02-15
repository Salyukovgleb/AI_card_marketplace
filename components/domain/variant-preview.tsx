import type { EditableState, Ratio } from "@/lib/types";
import { cn, getRatioPercent } from "@/lib/utils";

interface VariantPreviewProps {
  state: EditableState;
  ratio: Ratio;
  className?: string;
}

export function VariantPreview({ state, ratio, className }: VariantPreviewProps) {
  const percent = getRatioPercent(ratio);

  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-border", className)}>
      <div style={{ paddingTop: `${percent}%` }} />
      <div
        className="absolute inset-0"
        style={{
          background: state.background.value,
        }}
      >
        {state.safeAreaEnabled ? (
          <div className="pointer-events-none absolute inset-[6%] rounded-xl border border-dashed border-white/40" />
        ) : null}
        {state.elements
          .slice()
          .sort((a, b) => a.zIndex - b.zIndex)
          .map((element) => {
            const base = {
              left: `${(element.x / 560) * 100}%`,
              top: `${(element.y / 560) * 100}%`,
              width: `${(element.w / 560) * 100}%`,
              height: `${(element.h / 560) * 100}%`,
              opacity: element.opacity,
              transform: `rotate(${element.rotation}deg)`,
              position: "absolute" as const,
            };

            if (element.type === "image") {
              return (
                <img
                  key={element.id}
                  src={element.props.src}
                  alt="preview"
                  className="pointer-events-none"
                  style={{
                    ...base,
                    borderRadius: `${element.props.borderRadius}px`,
                    objectFit: element.props.objectFit,
                    boxShadow: element.props.shadow,
                  }}
                />
              );
            }

            if (element.type === "shape") {
              return (
                <div
                  key={element.id}
                  style={{
                    ...base,
                    background: element.props.fill,
                    borderRadius: `${element.props.borderRadius}px`,
                    border: `${element.props.borderWidth}px solid ${element.props.borderColor}`,
                    boxShadow: element.props.shadow,
                  }}
                />
              );
            }

            return (
              <div
                key={element.id}
                style={{
                  ...base,
                  color: element.props.color,
                  fontSize: `${Math.max(11, element.props.fontSize / 2.4)}px`,
                  fontWeight: element.props.fontWeight,
                  fontFamily: element.props.fontFamily,
                  letterSpacing: `${element.props.letterSpacing}px`,
                  lineHeight: element.props.lineHeight,
                  textAlign: element.props.align,
                }}
              >
                {element.props.text}
              </div>
            );
          })}
      </div>
    </div>
  );
}
