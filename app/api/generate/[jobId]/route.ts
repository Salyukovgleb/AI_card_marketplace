import { NextResponse } from "next/server";
import { getGenerationJob } from "@/lib/mock-db";

interface RouteContext {
  params: Promise<{ jobId: string }>;
}

export async function GET(_: Request, context: RouteContext) {
  const { jobId } = await context.params;
  const item = getGenerationJob(jobId);

  if (!item) {
    return NextResponse.json({ error: "Job не найден" }, { status: 404 });
  }

  return NextResponse.json({ item });
}
