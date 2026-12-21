import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const items = await prisma.experience.findMany({
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const created = await prisma.experience.create({
    data: {
      role: body.role,
      company: body.company,
      period: body.period,
      status: body.status || "Completed",
      summary: body.summary,
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(created, { status: 201 });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const updated = await prisma.experience.update({
    where: { id: Number(body.id) },
    data: {
      role: body.role,
      company: body.company,
      period: body.period,
      status: body.status,
      summary: body.summary,
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(new URL(req.url).searchParams.get("id"));
  await prisma.experience.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}