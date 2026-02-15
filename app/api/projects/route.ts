import { NextResponse } from "next/server";
import { createProject, listProjects } from "@/lib/mock-db";
import { createProjectSchema } from "@/lib/schemas";

export async function GET() {
  const items = listProjects();
  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const payload = createProjectSchema.parse(raw);
    const item = createProject(payload);

    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Не удалось создать проект",
      },
      { status: 400 },
    );
  }
}
