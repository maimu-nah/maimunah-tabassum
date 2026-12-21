import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const profile = await prisma.siteProfile.findUnique({ where: { id: 1 } });
  return NextResponse.json(profile);
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const updated = await prisma.siteProfile.upsert({
    where: { id: 1 },
    update: {
      name: body.name,
      role: body.role,
      tagline: body.tagline,
      aboutBio: body.aboutBio,
      location: body.location,
      email: body.email,
      socials: body.socials ?? undefined,
    },
    create: {
      id: 1,
      name: body.name,
      role: body.role,
      tagline: body.tagline,
      aboutBio: body.aboutBio,
      location: body.location,
      email: body.email,
      socials: body.socials ?? undefined,
    },
  });

  return NextResponse.json(updated);
}