import { NextResponse } from "next/server";
import { startGeneration } from "@/lib/mock-db";
import { startGenerationSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = startGenerationSchema.parse(raw);
    const job = startGeneration(payload.projectId);

    if (!job) {
      return NextResponse.json({ error: "Проект не найден" }, { status: 404 });
    }

    return NextResponse.json({ jobId: job.id, item: job });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Не удалось запустить генерацию",
      },
      { status: 400 },
    );
  }
}
