import { nanoid } from "nanoid";
import type { EditableState, Project, Ratio, StyleKind, Variant } from "@/lib/types";

const PRESET_BACKGROUNDS: Record<StyleKind, string> = {
  minimal: "linear-gradient(140deg, #1d222a 0%, #0f1318 100%)",
  bold: "linear-gradient(135deg, #16253d 0%, #0e1217 100%)",
  premium: "linear-gradient(135deg, #1f232a 0%, #0e1217 80%)",
  tech: "linear-gradient(135deg, #152333 0%, #0b1118 100%)",
  beauty: "linear-gradient(135deg, #2b2327 0%, #121317 100%)",
  kids: "linear-gradient(135deg, #1d2d2f 0%, #111518 100%)",
};

function getCanvasSize(ratio: Ratio) {
  if (ratio === "4:5") {
    return { w: 540, h: 675 };
  }

  if (ratio === "16:9") {
    return { w: 640, h: 360 };
  }

  return { w: 560, h: 560 };
}

export function buildEditableState(project: Project, index: number): EditableState {
  const { w, h } = getCanvasSize(project.ratio);
  const accentColors = ["#0EA5E9", "#10B981", "#38BDF8", "#14B8A6", "#22D3EE"];
  const accent = accentColors[index % accentColors.length];
  const firstAsset = project.assets.find((item) => item.type === "image")?.url;

  return {
    background: {
      type: "gradient",
      value: PRESET_BACKGROUNDS[project.stylePreset.style],
    },
    safeAreaEnabled: true,
    elements: [
      {
        id: nanoid(),
        type: "shape",
        x: 24,
        y: 24,
        w: w - 48,
        h: h - 48,
        rotation: 0,
        opacity: 0.45,
        zIndex: 1,
        props: {
          fill: accent,
          borderRadius: 28,
          borderColor: "#ffffff22",
          borderWidth: 1,
          shadow: "0 20px 60px rgba(0,0,0,0.35)",
        },
      },
      {
        id: nanoid(),
        type: "image",
        x: 48,
        y: 72,
        w: w - 96,
        h: h * 0.52,
        rotation: index % 2 === 0 ? -1 : 1,
        opacity: 1,
        zIndex: 2,
        props: {
          src:
            firstAsset ??
            `https://images.unsplash.com/photo-1518544801976-3e159e50e5bb?auto=format&fit=crop&w=1200&q=80&sig=${index + 1}`,
          borderRadius: 24,
          objectFit: "cover",
          shadow: "0 24px 60px rgba(7, 10, 14, 0.45)",
        },
      },
      {
        id: nanoid(),
        type: "text",
        x: 52,
        y: h * 0.68,
        w: w - 104,
        h: 62,
        rotation: 0,
        opacity: 1,
        zIndex: 3,
        props: {
          text: project.fields.title,
          color: "#f8fafc",
          fontSize: 34,
          fontWeight: 700,
          align: "left",
          letterSpacing: 0.1,
          lineHeight: 1.2,
          fontFamily: "var(--font-manrope)",
        },
      },
      {
        id: nanoid(),
        type: "text",
        x: 52,
        y: h * 0.8,
        w: w - 104,
        h: 42,
        rotation: 0,
        opacity: 0.9,
        zIndex: 4,
        props: {
          text: project.fields.usp || "Премиальное качество для маркетплейса",
          color: "#d1d9e6",
          fontSize: 18,
          fontWeight: 500,
          align: "left",
          letterSpacing: 0,
          lineHeight: 1.3,
          fontFamily: "var(--font-inter)",
        },
      },
      {
        id: nanoid(),
        type: "text",
        x: w - 190,
        y: 32,
        w: 140,
        h: 40,
        rotation: 0,
        opacity: 1,
        zIndex: 5,
        props: {
          text: project.fields.price ? `${project.fields.price}` : "от 1 990 ₽",
          color: "#f8fafc",
          fontSize: 20,
          fontWeight: 700,
          align: "right",
          letterSpacing: 0,
          lineHeight: 1,
          fontFamily: "var(--font-manrope)",
        },
      },
    ],
  };
}

export function buildVariant(project: Project, index: number): Variant {
  return {
    id: nanoid(),
    projectId: project.id,
    previewUrl: `https://picsum.photos/seed/${project.id}-${index}/1080/1350`,
    editableState: buildEditableState(project, index),
    createdAt: new Date().toISOString(),
  };
}

export function applyQuickPreset(state: EditableState, preset: "premium" | "autoAlign" | "contrast"): EditableState {
  if (preset === "premium") {
    return {
      ...state,
      background: {
        type: "gradient",
        value: "linear-gradient(140deg, #252a31 0%, #0f1318 90%)",
      },
      elements: state.elements.map((item) => {
        if (item.type === "shape") {
          return {
            ...item,
            opacity: 0.55,
            props: {
              ...item.props,
              fill: "#1a7764",
            },
          };
        }

        if (item.type === "text") {
          return {
            ...item,
            props: {
              ...item.props,
              color: item.zIndex > 3 ? "#f8fafc" : "#dde7f3",
            },
          };
        }

        return item;
      }),
    };
  }

  if (preset === "autoAlign") {
    const sorted = [...state.elements].sort((a, b) => a.zIndex - b.zIndex);
    let currentY = 52;

    return {
      ...state,
      elements: sorted.map((item) => {
        if (item.type === "text") {
          const result = {
            ...item,
            x: 52,
            y: currentY,
          };
          currentY += item.h + 12;
          return result;
        }

        return item;
      }),
    };
  }

  return {
    ...state,
    elements: state.elements.map((item) => {
      if (item.type === "shape") {
        return {
          ...item,
          opacity: Math.min(0.8, item.opacity + 0.12),
        };
      }

      if (item.type === "text") {
        return {
          ...item,
          props: {
            ...item.props,
            color: "#ffffff",
            fontWeight: Math.min(900, item.props.fontWeight + 100),
          },
        };
      }

      return item;
    }),
  };
}
