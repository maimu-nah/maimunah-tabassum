"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillsData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Frontend", "Backend", "Database", "Tools"] as const;

export default function Toolbox() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const filtered =
    active === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === active);

  // Scroll-driven section reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".toolbox-head",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            end: "top 50%",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        ".toolbox-filter",
        { y: 18, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: ".toolbox-filters",
            start: "top 90%",
            end: "top 62%",
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Chip stagger reveal + re-animate on filter change
  useEffect(() => {
    const ctx = gsap.context(() => {
      const chips = gsap.utils.toArray<HTMLElement>(".skill-chip");
      gsap.fromTo(
        chips,
        { y: 22, opacity: 0, scale: 0.86 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "back.out(1.6)",
          scrollTrigger: isFirstRender.current
            ? {
                trigger: gridRef.current,
                start: "top 88%",
                once: true,
              }
            : undefined,
        }
      );
    }, gridRef);

    isFirstRender.current = false;
    const refreshFrame = window.requestAnimationFrame(() =>
      ScrollTrigger.refresh()
    );

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      ctx.revert();
    };
  }, [active]);

  return (
    <section
      id="toolbox"
      ref={sectionRef}
      className="bg-sage text-forest py-20 md:py-28 px-5 md:px-8"
    >
      <div className="max-w-5xl mx-auto text-center">
        <span className="toolbox-head block text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
          Tech Stack
        </span>
        <h2 className="toolbox-head mt-3 text-3xl md:text-5xl font-black tracking-tight">
          The Toolbox
        </h2>
        <p className="toolbox-head mt-4 max-w-xl mx-auto text-sm md:text-base text-forest/80">
          Filter the languages, frameworks, and tools I use to build full-stack web apps.
        </p>

        {/* Category Filter Pills */}
        <div className="toolbox-filters mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {categories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`toolbox-filter px-5 py-2 rounded-full text-sm font-bold cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? "bg-forest text-linen shadow-md"
                    : "bg-linen text-forest border border-forest/15 hover:bg-forest/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div
          ref={gridRef}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {filtered.map((skill) => (
            <div
              key={skill.id}
              className="skill-chip px-5 py-3 rounded-2xl bg-linen border border-forest/10 text-forest font-bold text-sm md:text-base shadow-sm flex items-center gap-2.5 transition-[translate] duration-300 hover:-translate-y-1"
            >
              <span>{skill.name}</span>
              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-sage text-forest/75">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
