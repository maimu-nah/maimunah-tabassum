import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "maimunah.tabassum.08@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Caad-Mun-246#-=";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {passwordHash},
    create: { email: adminEmail, passwordHash },
  });
console.log("Seeded admin:", adminEmail);
  await prisma.siteProfile.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: "Maimunah Tabassum",
      role: "Full-Stack Developer",
      tagline:
        "I design and build fast, scroll-driven web applications with clean architecture and thoughtful motion.",
      aboutBio:
        "I'm a computer science student and full-stack developer focused on building practical, user-friendly software for businesses and creators.",
      location: "Sylhet, Bangladesh",
      email: "maimunah.tabassum.08@gmail.com",
      socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/maimunah-tabassum",
    },
    {
      label: "GitHub",
      href: "https://github.com/maimu-nah",
    },
  ],
    },
  });

  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    await prisma.experience.createMany({
      data: [
        {
          role: "Full Stack Developer(Onsite)",
          company: "SmithIT",
          period: "November(2026) – Present",
          status: "Active",
          summary:
            "Building and maintaining production web software for real clients across frontend interfaces, backend APIs, and database workflows.",
          highlights: [
            "Develop and maintain a client hotel website, working across frontend and backend to deliver features for a real client.",
            "Collaborate with the team on requirements, code reviews, and releases.",
          ],
          techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
          sortOrder: 1,
        },
        {
          role: "Full Stack Developer(Remote)",
          company: "TechArenaX",
          period: "September(2026) – November(2026)",
          status: "Completed",
          summary:
            "Sole developer responsible for architecting, building, and end-to-end testing full-stack web applications from scratch.",
          highlights: [
            "Built a full stack e-commerce platform from scratch, including product catalog, shopping cart, checkout, user authentication, and an admin dashboard.",
            "Developed a company website from scratch, covering both frontend and backend.",
            "Worked as the sole developer on both projects and independently tested all features end to end before delivery.",
          ],
          techStack: ["Full Stack", "Authentication", "Admin Dashboard", "E-Commerce"],
          sortOrder: 2,
        },
      ],
    });
  }

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });