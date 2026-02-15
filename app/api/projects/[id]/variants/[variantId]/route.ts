import { NextResponse } from "next/server";
import { findVariant } from "@/lib/mock-db";

interface RouteContext {
  params: Promise<{ id: string; variantId: string }>;
}

export async function GET(_: Request, context: RouteContext) {
  const { id, variantId } = await context.params;
  const item = findVariant(id, variantId);

  if (!item) {
    return NextResponse.json({ error: "Вариант не найден" }, { status: 404 });
  }

  return NextResponse.json({ item });
}
