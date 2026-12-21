import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const items = await prisma.education.findMany({ orderBy: { sortOrder: "asc" } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const created = await prisma.education.create({
    data: {
      institution: body.institution,
      degree: body.degree,
      period: body.period,
      details: body.details || "",
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(created, { status: 201 });
}

export async function DELETE(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const id = Number(new URL(req.url).searchParams.get("id"));
  await prisma.education.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}