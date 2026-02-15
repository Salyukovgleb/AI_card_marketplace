import { NextResponse } from "next/server";
import { listPrompts, upsertPrompt } from "@/lib/mock-db";
import { promptTemplateSchema } from "@/lib/schemas";

export async function GET() {
  const items = listPrompts();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = promptTemplateSchema.parse(raw);

    const item = upsertPrompt({
      id: payload.id,
      name: payload.name,
      marketplace: payload.marketplace,
      ratio: payload.ratio,
      language: payload.language,
      systemPrompt: payload.systemPrompt,
      userPromptTemplate: payload.userPromptTemplate,
      negativePrompt: payload.negativePrompt,
      variablesSchema: payload.variablesSchema,
      enabled: payload.enabled,
      version: payload.version,
    });

    return NextResponse.json({ item });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Не удалось сохранить шаблон",
      },
      { status: 400 },
    );
  }
}
