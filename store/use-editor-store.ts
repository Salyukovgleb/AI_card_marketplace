"use client";

import { create } from "zustand";
import { applyQuickPreset } from "@/lib/canvas";
import type { EditableState, EditorElement } from "@/lib/types";

interface EditorSession {
  past: EditableState[];
  present: EditableState | null;
  future: EditableState[];
  selectedElementId: string | null;
  zoom: number;
}

interface EditorState {
  sessions: Record<string, EditorSession>;
  initSession: (variantId: string, state: EditableState) => void;
  selectElement: (variantId: string, elementId: string | null) => void;
  setZoom: (variantId: string, zoom: number) => void;
  updateElement: (
    variantId: string,
    elementId: string,
    patch: Partial<EditorElement>,
  ) => void;
  updateElementProps: (
    variantId: string,
    elementId: string,
    props: Record<string, unknown>,
  ) => void;
  reorderElement: (variantId: string, elementId: string, zIndex: number) => void;
  removeElement: (variantId: string, elementId: string) => void;
  pushState: (variantId: string, nextState: EditableState) => void;
  setSafeArea: (variantId: string, enabled: boolean) => void;
  setBackground: (variantId: string, value: string, type?: "solid" | "gradient") => void;
  applyPreset: (variantId: string, preset: "premium" | "autoAlign" | "contrast") => void;
  undo: (variantId: string) => void;
  redo: (variantId: string) => void;
}

function cloneState(state: EditableState) {
  return structuredClone(state);
}

export const useEditorStore = create<EditorState>((set, get) => ({
  sessions: {},
  initSession: (variantId, state) => {
    const existing = get().sessions[variantId];
    if (existing?.present) {
      return;
    }

    set((store) => ({
      sessions: {
        ...store.sessions,
        [variantId]: {
          past: [],
          present: cloneState(state),
          future: [],
          selectedElementId: null,
          zoom: 1,
        },
      },
    }));
  },
  selectElement: (variantId, elementId) => {
    set((store) => {
      const session = store.sessions[variantId];
      if (!session) {
        return store;
      }

      return {
        sessions: {
          ...store.sessions,
          [variantId]: {
            ...session,
            selectedElementId: elementId,
          },
        },
      };
    });
  },
  setZoom: (variantId, zoom) => {
    set((store) => {
      const session = store.sessions[variantId];
      if (!session) {
        return store;
      }

      return {
        sessions: {
          ...store.sessions,
          [variantId]: {
            ...session,
            zoom,
          },
        },
      };
    });
  },
  pushState: (variantId, nextState) => {
    set((store) => {
      const session = store.sessions[variantId];
      if (!session || !session.present) {
        return store;
      }

      return {
        sessions: {
          ...store.sessions,
          [variantId]: {
            ...session,
            past: [...session.past.slice(-49), cloneState(session.present)],
            present: cloneState(nextState),
            future: [],
          },
        },
      };
    });
  },
  updateElement: (variantId, elementId, patch) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.elements = nextState.elements.map((element) =>
      element.id === elementId ? ({ ...element, ...patch } as EditorElement) : element,
    );

    get().pushState(variantId, nextState);
  },
  updateElementProps: (variantId, elementId, props) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.elements = nextState.elements.map((element) => {
      if (element.id !== elementId) {
        return element;
      }

      return {
        ...element,
        props: {
          ...element.props,
          ...props,
        },
      } as EditorElement;
    });

    get().pushState(variantId, nextState);
  },
  reorderElement: (variantId, elementId, zIndex) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.elements = nextState.elements.map((element) =>
      element.id === elementId ? ({ ...element, zIndex } as EditorElement) : element,
    );

    get().pushState(variantId, nextState);
  },
  removeElement: (variantId, elementId) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.elements = nextState.elements.filter((item) => item.id !== elementId);

    set((store) => ({
      sessions: {
        ...store.sessions,
        [variantId]: {
          ...session,
          selectedElementId: session.selectedElementId === elementId ? null : session.selectedElementId,
        },
      },
    }));

    get().pushState(variantId, nextState);
  },
  setSafeArea: (variantId, enabled) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.safeAreaEnabled = enabled;
    get().pushState(variantId, nextState);
  },
  setBackground: (variantId, value, type = "gradient") => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    const nextState = cloneState(session.present);
    nextState.background = { value, type };
    get().pushState(variantId, nextState);
  },
  applyPreset: (variantId, preset) => {
    const session = get().sessions[variantId];
    if (!session?.present) {
      return;
    }

    get().pushState(variantId, applyQuickPreset(session.present, preset));
  },
  undo: (variantId) => {
    set((store) => {
      const session = store.sessions[variantId];
      if (!session?.present || session.past.length === 0) {
        return store;
      }

      const previous = session.past[session.past.length - 1];
      const nextPast = session.past.slice(0, -1);

      return {
        sessions: {
          ...store.sessions,
          [variantId]: {
            ...session,
            past: nextPast,
            present: cloneState(previous),
            future: [cloneState(session.present), ...session.future],
          },
        },
      };
    });
  },
  redo: (variantId) => {
    set((store) => {
      const session = store.sessions[variantId];
      if (!session?.present || session.future.length === 0) {
        return store;
      }

      const [next, ...rest] = session.future;

      return {
        sessions: {
          ...store.sessions,
          [variantId]: {
            ...session,
            past: [...session.past, cloneState(session.present)],
            present: cloneState(next),
            future: rest,
          },
        },
      };
    });
  },
}));
