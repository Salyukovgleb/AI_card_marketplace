import type {
  CreateProjectPayload,
  GenerationJob,
  Project,
  PromptTemplate,
  StartGenerationPayload,
  Variant,
} from "@/lib/types";

async function safeJson<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { error?: string };

  if (!response.ok) {
    throw new Error(data.error || "Ошибка запроса");
  }

  return data;
}

export async function listProjectsApi(): Promise<{ items: Project[] }> {
  const response = await fetch("/api/projects", { cache: "no-store" });
  return safeJson(response);
}

export async function createProjectApi(payload: CreateProjectPayload): Promise<{ item: Project }> {
  const response = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return safeJson(response);
}

export async function getProjectApi(projectId: string): Promise<{ item: Project }> {
  const response = await fetch(`/api/projects/${projectId}`, { cache: "no-store" });
  return safeJson(response);
}

export async function startGenerationApi(payload: StartGenerationPayload): Promise<{ jobId: string }> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return safeJson(response);
}

export async function getGenerationJobApi(jobId: string): Promise<{ item: GenerationJob }> {
  const response = await fetch(`/api/generate/${jobId}`, { cache: "no-store" });
  return safeJson(response);
}

export async function listPromptsApi(): Promise<{ items: PromptTemplate[] }> {
  const response = await fetch("/api/prompts", { cache: "no-store" });
  return safeJson(response);
}

export async function upsertPromptApi(payload: Partial<PromptTemplate>): Promise<{ item: PromptTemplate }> {
  const response = await fetch("/api/prompts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  return safeJson(response);
}

export async function getPromptApi(promptId: string): Promise<{ item: PromptTemplate }> {
  const response = await fetch(`/api/prompts/${promptId}`, { cache: "no-store" });
  return safeJson(response);
}

export async function getVariantApi(
  projectId: string,
  variantId: string,
): Promise<{ item: Variant }> {
  const response = await fetch(`/api/projects/${projectId}/variants/${variantId}`, {
    cache: "no-store",
  });

  return safeJson(response);
}
