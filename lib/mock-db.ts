import { nanoid } from "nanoid";
import { GENERATION_STEPS } from "@/lib/constants";
import { buildVariant } from "@/lib/canvas";
import type {
  CreateProjectPayload,
  GenerationJob,
  Project,
  PromptTemplate,
} from "@/lib/types";

type DB = {
  projects: Project[];
  prompts: PromptTemplate[];
  jobs: GenerationJob[];
};

const now = () => new Date().toISOString();

const seedPrompts: PromptTemplate[] = [
  {
    id: nanoid(),
    name: "WB Премиум-хиро",
    marketplace: "wb",
    ratio: "4:5",
    language: "ru",
    systemPrompt:
      "Ты senior product card designer. Создай чистый, премиальный, высококонверсионный layout для маркетплейса.",
    userPromptTemplate:
      "Товар: {{title}}. Бренд: {{brandName}}. Описание: {{description}}. УТП: {{usp}}. Цена: {{price}}.",
    negativePrompt: "Не использовать шумный фон, кислотные цвета, мелкий нечитаемый текст.",
    variablesSchema: {
      title: "string",
      brandName: "string",
      description: "string",
      usp: "string",
      price: "string",
    },
    enabled: true,
    version: 1,
    updatedAt: now(),
  },
  {
    id: nanoid(),
    name: "Универсальный чистый макет",
    marketplace: "universal",
    ratio: "1:1",
    language: "ru",
    systemPrompt: "Ты эксперт по рекламным карточкам. Сохрани баланс читаемости и эстетики.",
    userPromptTemplate:
      "Собери карточку для {{title}}. Сделай акцент на {{usp}} и цене {{price}}. Бренд: {{brandName}}.",
    negativePrompt: "Избегать визуального мусора и перегруженных иконок.",
    variablesSchema: {
      title: "string",
      usp: "string",
      price: "string",
      brandName: "string",
      description: "string",
    },
    enabled: true,
    version: 2,
    updatedAt: now(),
  },
];

const db: DB = {
  projects: [],
  prompts: seedPrompts,
  jobs: [],
};

export function listProjects() {
  return [...db.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getProjectById(id: string) {
  return db.projects.find((project) => project.id === id) ?? null;
}

export function createProject(payload: CreateProjectPayload) {
  const project: Project = {
    id: nanoid(),
    ...payload,
    createdAt: now(),
    updatedAt: now(),
  };

  db.projects.unshift(project);
  return project;
}

export function listPrompts() {
  return [...db.prompts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getPromptById(id: string) {
  return db.prompts.find((prompt) => prompt.id === id) ?? null;
}

export function upsertPrompt(
  payload: Omit<PromptTemplate, "id" | "updatedAt" | "version"> &
    Partial<Pick<PromptTemplate, "id" | "version">>,
) {
  if (payload.id) {
    const existing = getPromptById(payload.id);

    if (existing) {
      existing.name = payload.name;
      existing.marketplace = payload.marketplace;
      existing.ratio = payload.ratio;
      existing.language = payload.language;
      existing.systemPrompt = payload.systemPrompt;
      existing.userPromptTemplate = payload.userPromptTemplate;
      existing.negativePrompt = payload.negativePrompt;
      existing.variablesSchema = payload.variablesSchema;
      existing.enabled = payload.enabled;
      existing.version = (existing.version ?? 1) + 1;
      existing.updatedAt = now();
      return existing;
    }
  }

  const prompt: PromptTemplate = {
    id: nanoid(),
    name: payload.name,
    marketplace: payload.marketplace,
    ratio: payload.ratio,
    language: payload.language,
    systemPrompt: payload.systemPrompt,
    userPromptTemplate: payload.userPromptTemplate,
    negativePrompt: payload.negativePrompt,
    variablesSchema: payload.variablesSchema,
    enabled: payload.enabled,
    version: payload.version ?? 1,
    updatedAt: now(),
  };

  db.prompts.unshift(prompt);
  return prompt;
}

export function startGeneration(projectId: string) {
  const project = getProjectById(projectId);

  if (!project) {
    return null;
  }

  const recentRunningJob = db.jobs.find(
    (job) =>
      job.projectId === projectId &&
      (job.status === "running" || job.status === "queued") &&
      Date.now() - new Date(job.startedAt).getTime() < 20_000,
  );

  if (recentRunningJob) {
    return recentRunningJob;
  }

  const job: GenerationJob = {
    id: nanoid(),
    projectId,
    status: "running",
    progress: 3,
    startedAt: now(),
    updatedAt: now(),
    steps: GENERATION_STEPS.map((step, index) => ({
      ...step,
      done: index === 0,
    })),
    variants: [],
  };

  db.jobs.unshift(job);
  return job;
}

function computeProgress(job: GenerationJob) {
  const elapsed = Date.now() - new Date(job.startedAt).getTime();
  const totalDurationMs = 15_000;
  const progress = Math.min(100, Math.max(job.progress, Math.floor((elapsed / totalDurationMs) * 100)));

  if (job.status !== "completed") {
    job.progress = progress;

    job.steps = job.steps.map((step, index) => {
      const threshold = (index + 1) * 25;
      return {
        ...step,
        done: progress >= threshold,
      };
    });

    if (progress >= 100) {
      const project = getProjectById(job.projectId);
      if (project) {
        job.variants = Array.from({ length: 5 }).map((_, index) => buildVariant(project, index));
      }

      job.status = "completed";
      job.updatedAt = now();
    } else {
      job.status = "running";
      job.updatedAt = now();
    }
  }

  return job;
}

export function getGenerationJob(id: string) {
  const job = db.jobs.find((item) => item.id === id);
  if (!job) {
    return null;
  }

  return computeProgress(job);
}

export function listProjectJobs(projectId: string) {
  return db.jobs.filter((job) => job.projectId === projectId).map((job) => computeProgress(job));
}

export function findVariant(projectId: string, variantId: string) {
  const jobs = listProjectJobs(projectId);

  for (const job of jobs) {
    const variant = job.variants.find((item) => item.id === variantId);
    if (variant) {
      return variant;
    }
  }

  return null;
}
