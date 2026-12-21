import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const items = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const created = await prisma.project.create({
    data: {
      title: body.title,
      category: body.category,
      description: body.description,
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      liveUrl: body.liveUrl || null,
      githubUrl: body.githubUrl || null,
      theme: body.theme || "sage",
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const updated = await prisma.project.update({
    where: { id: Number(body.id) },
    data: {
      title: body.title,
      category: body.category,
      description: body.description,
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      liveUrl: body.liveUrl || null,
      githubUrl: body.githubUrl || null,
      theme: body.theme || "sage",
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(new URL(req.url).searchParams.get("id"));
  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}