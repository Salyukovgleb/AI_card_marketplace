import { NextResponse } from "next/server";
import { getProjectById } from "@/lib/mock-db";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_: Request, context: RouteContext) {
  const { id } = await context.params;
  const item = getProjectById(id);

  if (!item) {
    return NextResponse.json({ error: "Проект не найден" }, { status: 404 });
  }

  return NextResponse.json({ item });
}
