"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Trash2, Plus, Save, ExternalLink } from "lucide-react";

type Tab = "profile" | "experience" | "projects" | "education" | "skills" | "awards";

export default function AdminDashboard({
  adminEmail,
  initialData,
}: {
  adminEmail: string;
  initialData: any;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("profile");
  const [statusMsg, setStatusMsg] = useState("");

  // Profile state
  const [profile, setProfile] = useState(
    initialData.profile || {
      name: "",
      role: "",
      tagline: "",
      aboutBio: "",
      location: "",
      email: "",
    }
  );

  // Lists state
  const [experiences, setExperiences] = useState<any[]>(initialData.experiences);
  const [projects, setProjects] = useState<any[]>(initialData.projects);
  const [education, setEducation] = useState<any[]>(initialData.education);
  const [skills, setSkills] = useState<any[]>(initialData.skills);
  const [awards, setAwards] = useState<any[]>(initialData.awards);

  // New item forms
  const [newExp, setNewExp] = useState({
    role: "",
    company: "",
    period: "",
    status: "Completed",
    summary: "",
    highlights: "",
    techStack: "",
  });
  const [newProj, setNewProj] = useState({
    title: "",
    category: "",
    description: "",
    techStack: "",
    liveUrl: "",
    githubUrl: "",
    theme: "sage",
  });
  const [newEdu, setNewEdu] = useState({
    institution: "",
    degree: "",
    period: "",
    details: "",
  });
  const [newSkill, setNewSkill] = useState({ name: "", category: "Frontend" });
  const [newAward, setNewAward] = useState({
    title: "",
    organization: "",
    year: "",
    description: "",
  });

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(""), 2500);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    if (res.ok) flash("Profile saved!");
  };

  const addExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/experience", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newExp,
        highlights: newExp.highlights.split("\n").map((s) => s.trim()).filter(Boolean),
        techStack: newExp.techStack.split(",").map((s) => s.trim()).filter(Boolean),
      }),
    });
    if (res.ok) {
      const created = await res.json();
      setExperiences([...experiences, created]);
      setNewExp({ role: "", company: "", period: "", status: "Completed", summary: "", highlights: "", techStack: "" });
      flash("Experience added!");
    }
  };

  const addProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...newProj,
        techStack: newProj.techStack.split(",").map((s) => s.trim()).filter(Boolean),
      }),
    });
    if (res.ok) {
      const created = await res.json();
      setProjects([...projects, created]);
      setNewProj({ title: "", category: "", description: "", techStack: "", liveUrl: "", githubUrl: "", theme: "sage" });
      flash("Project added!");
    }
  };

  const addEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/education", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newEdu),
    });
    if (res.ok) {
      const created = await res.json();
      setEducation([...education, created]);
      setNewEdu({ institution: "", degree: "", period: "", details: "" });
      flash("Education added!");
    }
  };

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newSkill),
    });
    if (res.ok) {
      const created = await res.json();
      setSkills([...skills, created]);
      setNewSkill({ name: "", category: "Frontend" });
      flash("Skill added!");
    }
  };

  const addAward = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/awards", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newAward),
    });
    if (res.ok) {
      const created = await res.json();
      setAwards([...awards, created]);
      setNewAward({ title: "", organization: "", year: "", description: "" });
      flash("Award added!");
    }
  };

  const deleteItem = async (
    endpoint: string,
    id: number,
    setter: React.Dispatch<React.SetStateAction<any[]>>
  ) => {
    const res = await fetch(`/api/${endpoint}?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setter((prev) => prev.filter((item) => item.id !== id));
      flash("Deleted.");
    }
  };

  const inputCls =
    "w-full px-4 py-2.5 rounded-xl bg-linen border border-forest/15 text-sm font-medium text-forest focus:outline-none focus:border-forest";

  return (
    <div className="min-h-screen bg-linen text-forest">
      {/* Top bar */}
      <header className="bg-forest text-linen px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg font-black tracking-tight">Portfolio Admin</h1>
          <p className="text-xs text-sage/80">{adminEmail}</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage/15 text-linen text-xs font-bold hover:bg-sage/25"
          >
            View Site <ExternalLink size={14} />
          </a>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-linen text-forest text-xs font-bold hover:bg-sage cursor-pointer"
          >
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-5 py-10">
        {statusMsg && (
          <div className="mb-6 px-4 py-3 rounded-2xl bg-forest text-linen text-sm font-bold">
            {statusMsg}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(["profile", "experience", "projects", "education", "skills", "awards"] as Tab[]).map(
            (t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                  tab === t
                    ? "bg-forest text-linen"
                    : "bg-sage text-forest hover:bg-forest/15"
                }`}
              >
                {t}
              </button>
            )
          )}
        </div>

        {/* PROFILE TAB */}
        {tab === "profile" && (
          <form onSubmit={saveProfile} className="rounded-3xl bg-sage p-6 md:p-8 flex flex-col gap-4">
            <h2 className="text-xl font-black">Site Profile</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className={inputCls} placeholder="Name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              <input className={inputCls} placeholder="Role" value={profile.role} onChange={(e) => setProfile({ ...profile, role: e.target.value })} />
              <input className={inputCls} placeholder="Location" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
              <input className={inputCls} placeholder="Email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
            </div>
            <textarea className={inputCls} rows={2} placeholder="Tagline" value={profile.tagline} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} />
            <textarea className={inputCls} rows={4} placeholder="About Bio" value={profile.aboutBio} onChange={(e) => setProfile({ ...profile, aboutBio: e.target.value })} />
            <button type="submit" className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-linen text-sm font-bold cursor-pointer">
              <Save size={16} /> Save Profile
            </button>
          </form>
        )}

        {/* EXPERIENCE TAB */}
        {tab === "experience" && (
          <div className="space-y-8">
            <form onSubmit={addExperience} className="rounded-3xl bg-sage p-6 flex flex-col gap-3">
              <h2 className="text-lg font-black">Add Experience</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input required className={inputCls} placeholder="Role" value={newExp.role} onChange={(e) => setNewExp({ ...newExp, role: e.target.value })} />
                <input required className={inputCls} placeholder="Company" value={newExp.company} onChange={(e) => setNewExp({ ...newExp, company: e.target.value })} />
                <input required className={inputCls} placeholder="Period (e.g. 2026 – Present)" value={newExp.period} onChange={(e) => setNewExp({ ...newExp, period: e.target.value })} />
              </div>
              <textarea required className={inputCls} rows={2} placeholder="Summary" value={newExp.summary} onChange={(e) => setNewExp({ ...newExp, summary: e.target.value })} />
              <textarea className={inputCls} rows={3} placeholder="Highlights (one per line)" value={newExp.highlights} onChange={(e) => setNewExp({ ...newExp, highlights: e.target.value })} />
              <input className={inputCls} placeholder="Tech stack (comma separated)" value={newExp.techStack} onChange={(e) => setNewExp({ ...newExp, techStack: e.target.value })} />
              <button type="submit" className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-linen text-xs font-bold cursor-pointer">
                <Plus size={15} /> Add Role
              </button>
            </form>

            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="rounded-2xl bg-sage/60 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-black">{exp.role} @ {exp.company}</p>
                    <p className="text-xs text-forest/70">{exp.period}</p>
                  </div>
                  <button onClick={() => deleteItem("experience", exp.id, setExperiences)} className="p-2 rounded-full bg-forest text-linen cursor-pointer">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="space-y-8">
            <form onSubmit={addProject} className="rounded-3xl bg-sage p-6 flex flex-col gap-3">
              <h2 className="text-lg font-black">Add Project</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input required className={inputCls} placeholder="Title" value={newProj.title} onChange={(e) => setNewProj({ ...newProj, title: e.target.value })} />
                <input required className={inputCls} placeholder="Category" value={newProj.category} onChange={(e) => setNewProj({ ...newProj, category: e.target.value })} />
              </div>
              <textarea required className={inputCls} rows={3} placeholder="Description" value={newProj.description} onChange={(e) => setNewProj({ ...newProj, description: e.target.value })} />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input className={inputCls} placeholder="Tech stack (comma separated)" value={newProj.techStack} onChange={(e) => setNewProj({ ...newProj, techStack: e.target.value })} />
                <input className={inputCls} placeholder="Live URL" value={newProj.liveUrl} onChange={(e) => setNewProj({ ...newProj, liveUrl: e.target.value })} />
                <input className={inputCls} placeholder="GitHub URL" value={newProj.githubUrl} onChange={(e) => setNewProj({ ...newProj, githubUrl: e.target.value })} />
              </div>
              <button type="submit" className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-linen text-xs font-bold cursor-pointer">
                <Plus size={15} /> Add Project
              </button>
            </form>

            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="rounded-2xl bg-sage/60 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-black">{p.title}</p>
                    <p className="text-xs text-forest/70">{p.category}</p>
                  </div>
                  <button onClick={() => deleteItem("projects", p.id, setProjects)} className="p-2 rounded-full bg-forest text-linen cursor-pointer">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EDUCATION TAB */}
        {tab === "education" && (
          <div className="space-y-8">
            <form onSubmit={addEducation} className="rounded-3xl bg-sage p-6 flex flex-col gap-3">
              <h2 className="text-lg font-black">Add Education</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input required className={inputCls} placeholder="Institution" value={newEdu.institution} onChange={(e) => setNewEdu({ ...newEdu, institution: e.target.value })} />
                <input required className={inputCls} placeholder="Degree" value={newEdu.degree} onChange={(e) => setNewEdu({ ...newEdu, degree: e.target.value })} />
                <input required className={inputCls} placeholder="Period" value={newEdu.period} onChange={(e) => setNewEdu({ ...newEdu, period: e.target.value })} />
              </div>
              <textarea className={inputCls} rows={2} placeholder="Details" value={newEdu.details} onChange={(e) => setNewEdu({ ...newEdu, details: e.target.value })} />
              <button type="submit" className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-linen text-xs font-bold cursor-pointer">
                <Plus size={15} /> Add Education
              </button>
            </form>

            <div className="space-y-3">
              {education.map((ed) => (
                <div key={ed.id} className="rounded-2xl bg-sage/60 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-black">{ed.degree}</p>
                    <p className="text-xs text-forest/70">{ed.institution} · {ed.period}</p>
                  </div>
                  <button onClick={() => deleteItem("education", ed.id, setEducation)} className="p-2 rounded-full bg-forest text-linen cursor-pointer">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {tab === "skills" && (
          <div className="space-y-8">
            <form onSubmit={addSkill} className="rounded-3xl bg-sage p-6 flex flex-wrap items-center gap-3">
              <input required className={`${inputCls} max-w-xs`} placeholder="Skill name (e.g. PostgreSQL)" value={newSkill.name} onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })} />
              <select className={`${inputCls} max-w-[180px]`} value={newSkill.category} onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="Tools">Tools</option>
              </select>
              <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-linen text-xs font-bold cursor-pointer">
                <Plus size={15} /> Add Skill
              </button>
            </form>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((s) => (
                <div key={s.id} className="px-4 py-2 rounded-full bg-sage flex items-center gap-3 text-sm font-bold">
                  <span>{s.name} ({s.category})</span>
                  <button onClick={() => deleteItem("skills", s.id, setSkills)} className="text-forest/70 hover:text-forest cursor-pointer">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AWARDS TAB */}
        {tab === "awards" && (
          <div className="space-y-8">
            <form onSubmit={addAward} className="rounded-3xl bg-sage p-6 flex flex-col gap-3">
              <h2 className="text-lg font-black">Add Award</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input required className={inputCls} placeholder="Title" value={newAward.title} onChange={(e) => setNewAward({ ...newAward, title: e.target.value })} />
                <input required className={inputCls} placeholder="Organization" value={newAward.organization} onChange={(e) => setNewAward({ ...newAward, organization: e.target.value })} />
                <input required className={inputCls} placeholder="Year" value={newAward.year} onChange={(e) => setNewAward({ ...newAward, year: e.target.value })} />
              </div>
              <textarea className={inputCls} rows={2} placeholder="Description" value={newAward.description} onChange={(e) => setNewAward({ ...newAward, description: e.target.value })} />
              <button type="submit" className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-linen text-xs font-bold cursor-pointer">
                <Plus size={15} /> Add Award
              </button>
            </form>

            <div className="space-y-3">
              {awards.map((a) => (
                <div key={a.id} className="rounded-2xl bg-sage/60 p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-black">{a.title} ({a.year})</p>
                    <p className="text-xs text-forest/70">{a.organization}</p>
                  </div>
                  <button onClick={() => deleteItem("awards", a.id, setAwards)} className="p-2 rounded-full bg-forest text-linen cursor-pointer">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}