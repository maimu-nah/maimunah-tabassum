"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, FileDown } from "lucide-react";
import { profileData, projectsData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Immediate entrance
      gsap.fromTo(
        ".hero-stagger",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      // Continuous scroll parallax on the title
      gsap.to(".hero-title", {
        y: -70,
        scale: 0.94,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Fanned card arc spreads horizontally and tilts as you scroll
      gsap.utils.toArray<HTMLElement>(".fan-card").forEach((card, i) => {
        const offset = i - 1.5; // -1.5, -0.5, 0.5, 1.5
        gsap.fromTo(
          card,
          { x: 0, y: Math.abs(offset) * 18, rotation: offset * 3 },
          {
            x: offset * 95,
            y: -Math.abs(offset) * 10 - 25,
            rotation: offset * 9,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative bg-forest text-linen pt-28 pb-20 md:pt-36 md:pb-28 px-5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center">
        <div className="hero-title will-change-transform">
          <p className="hero-stagger text-xs md:text-sm font-bold uppercase tracking-[0.28em] text-sage/80 mb-5">
            {profileData.role}
          </p>

          <h1 className="hero-stagger text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter leading-[0.9] text-linen">
            {profileData.name}
          </h1>

          <p className="hero-stagger mt-5 max-w-xl mx-auto text-sm md:text-lg text-linen/75">
            {profileData.tagline}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-linen text-forest font-bold text-sm hover:bg-sage transition-colors"
            >
              Explore Work
              <ArrowDownRight size={16} />
            </a>
            {profileData.cvUrl && (
              <a
                href={profileData.cvUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-sage/40 text-linen font-semibold text-sm hover:bg-sage/15 transition-colors"
              >
                View CV
                <FileDown size={16} />
              </a>
            )}
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 rounded-full border border-sage/40 text-linen font-semibold text-sm hover:bg-sage/15 transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Scroll-scrubbed fanned deck */}
        <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {projectsData.slice(0, 4).map((project, i) => (
            <div
              key={project.id}
              className={`fan-card will-change-transform rounded-2xl p-4 md:p-5 text-left border shadow-2xl ${
                i % 2 === 0
                  ? "bg-linen text-forest border-linen/40"
                  : "bg-sage text-forest border-forest/15"
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-65">
                0{i + 1} · {project.category}
              </span>
              <h3 className="mt-1.5 text-sm md:text-base font-extrabold leading-tight">
                {project.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1">
                {project.techStack.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-forest/10 text-[10px] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}