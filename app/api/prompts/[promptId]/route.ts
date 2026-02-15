import { NextResponse } from "next/server";
import { getPromptById } from "@/lib/mock-db";

interface RouteContext {
  params: Promise<{ promptId: string }>;
}

export async function GET(_: Request, context: RouteContext) {
  const { promptId } = await context.params;
  const item = getPromptById(promptId);

  if (!item) {
    return NextResponse.json({ error: "Шаблон не найден" }, { status: 404 });
  }

  return NextResponse.json({ item });
}
