import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AdminDashboard from "@/components/AdminDashboard";

async function AdminContent() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  const [profile, experiences, projects, education, skills, awards] =
    await Promise.all([
      prisma.siteProfile.findUnique({ where: { id: 1 } }),
      prisma.experience.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
      prisma.project.findMany({ orderBy: [{ sortOrder: "asc" }, { id: "asc" }] }),
      prisma.education.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.skill.findMany({ orderBy: { id: "asc" } }),
      prisma.award.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

  return (
    <AdminDashboard
      adminEmail={session.email}
      initialData={{ profile, experiences, projects, education, skills, awards }}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-linen" />}>
      <AdminContent />
    </Suspense>
  );
}
