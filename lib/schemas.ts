import { z } from "zod";

const marketplaceSchema = z.enum(["wb", "ozon", "avito", "shopify", "universal"]);
const ratioSchema = z.enum(["1:1", "4:5", "16:9"]);
const languageSchema = z.enum(["ru", "en"]);
const styleSchema = z.enum(["minimal", "bold", "premium", "tech", "beauty", "kids"]);

export const assetSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["image", "logo", "icon"]),
  url: z.string().min(1),
  meta: z
    .object({
      name: z.string().optional(),
      size: z.number().optional(),
      width: z.number().optional(),
      height: z.number().optional(),
    })
    .optional(),
});

export const projectFieldsSchema = z.object({
  title: z.string().min(1, "Название товара обязательно"),
  description: z.string().optional(),
  usp: z.string().optional(),
  price: z.string().optional(),
  discount: z.string().optional(),
  brandName: z.string().optional(),
});

export const stylePresetSchema = z.object({
  style: styleSchema,
  palette: z.string().min(1),
  fontPair: z.string().min(1),
});

export const createProjectSchema = z.object({
  name: z.string().min(2, "Введите имя проекта"),
  category: z.string().min(2, "Введите категорию"),
  marketplace: marketplaceSchema,
  ratio: ratioSchema,
  language: languageSchema,
  assets: z.array(assetSchema),
  fields: projectFieldsSchema,
  stylePreset: stylePresetSchema,
});

export const startGenerationSchema = z.object({
  projectId: z.string().min(1),
});

export const promptTemplateSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, "Укажите имя шаблона"),
  marketplace: marketplaceSchema,
  ratio: ratioSchema,
  language: languageSchema,
  systemPrompt: z.string().min(10, "System prompt слишком короткий"),
  userPromptTemplate: z.string().min(10, "User template слишком короткий"),
  negativePrompt: z.string().optional(),
  variablesSchema: z.record(z.string(), z.unknown()).refine((obj) => Object.keys(obj).length > 0, {
    message: "Схема переменных не может быть пустой",
  }),
  enabled: z.boolean(),
  version: z.number().int().positive().optional(),
});

export const authFormSchema = z.object({
  name: z.string().min(2, "Введите имя"),
  email: z.string().email("Некорректный email"),
  role: z.enum(["user", "admin"]),
});

export const wizardStepOneSchema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  marketplace: marketplaceSchema,
  ratio: ratioSchema,
  language: languageSchema,
});

export const wizardStepTwoSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  usp: z.string().optional(),
  price: z.string().optional(),
  discount: z.string().optional(),
  brandName: z.string().optional(),
});

export const wizardStepThreeSchema = z.object({
  style: styleSchema,
  palette: z.string().min(1),
  fontPair: z.string().min(1),
});

export const promptPreviewDataSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  usp: z.string().min(1),
  price: z.string().min(1),
  brandName: z.string().min(1),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type PromptTemplateInput = z.infer<typeof promptTemplateSchema>;
