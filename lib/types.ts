export type UserRole = "user" | "admin";

export type Marketplace = "wb" | "ozon" | "avito" | "shopify" | "universal";

export type Ratio = "1:1" | "4:5" | "16:9";

export type Language = "ru" | "en";

export type AssetType = "image" | "logo" | "icon";

export type StyleKind = "minimal" | "bold" | "premium" | "tech" | "beauty" | "kids";

export type GenerationStatus = "queued" | "running" | "completed" | "failed";

export interface AssetMeta {
  name?: string;
  size?: number;
  width?: number;
  height?: number;
}

export interface Asset {
  id: string;
  type: AssetType;
  url: string;
  meta?: AssetMeta;
}

export interface ProjectFields {
  title: string;
  description?: string;
  usp?: string;
  price?: string;
  discount?: string;
  brandName?: string;
}

export interface StylePresetConfig {
  style: StyleKind;
  palette: string;
  fontPair: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  marketplace: Marketplace;
  ratio: Ratio;
  language: Language;
  assets: Asset[];
  fields: ProjectFields;
  stylePreset: StylePresetConfig;
  createdAt: string;
  updatedAt: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  marketplace: Marketplace;
  ratio: Ratio;
  language: Language;
  systemPrompt: string;
  userPromptTemplate: string;
  negativePrompt?: string;
  variablesSchema: Record<string, unknown>;
  enabled: boolean;
  version: number;
  updatedAt: string;
}

export type EditorElementType = "image" | "text" | "shape";

export interface EditorBaseElement {
  id: string;
  type: EditorElementType;
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: number;
  opacity: number;
  zIndex: number;
}

export interface EditorTextElement extends EditorBaseElement {
  type: "text";
  props: {
    text: string;
    color: string;
    fontSize: number;
    fontWeight: number;
    align: "left" | "center" | "right";
    letterSpacing: number;
    lineHeight: number;
    fontFamily: string;
  };
}

export interface EditorImageElement extends EditorBaseElement {
  type: "image";
  props: {
    src: string;
    borderRadius: number;
    objectFit: "cover" | "contain";
    shadow: string;
  };
}

export interface EditorShapeElement extends EditorBaseElement {
  type: "shape";
  props: {
    fill: string;
    borderRadius: number;
    borderColor: string;
    borderWidth: number;
    shadow: string;
  };
}

export type EditorElement = EditorTextElement | EditorImageElement | EditorShapeElement;

export interface EditableState {
  background: {
    type: "solid" | "gradient";
    value: string;
  };
  safeAreaEnabled: boolean;
  elements: EditorElement[];
}

export interface Variant {
  id: string;
  projectId: string;
  previewUrl: string;
  editableState: EditableState;
  createdAt: string;
}

export interface GenerationStep {
  key: string;
  label: string;
  done: boolean;
}

export interface GenerationJob {
  id: string;
  projectId: string;
  status: GenerationStatus;
  progress: number;
  startedAt: string;
  updatedAt: string;
  steps: GenerationStep[];
  variants: Variant[];
}

export interface CreateProjectPayload {
  name: string;
  category: string;
  marketplace: Marketplace;
  ratio: Ratio;
  language: Language;
  assets: Asset[];
  fields: ProjectFields;
  stylePreset: StylePresetConfig;
}

export interface StartGenerationPayload {
  projectId: string;
}

export interface PromptPreviewInput {
  title: string;
  description: string;
  usp: string;
  price: string;
  brandName: string;
}
