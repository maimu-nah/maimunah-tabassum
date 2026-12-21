"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

const bgPalette = ["#1E2B24", "#D6D9CE", "#EFE9DD", "#1E2B24"];
const textPalette = ["#EFE9DD", "#1E2B24", "#1E2B24", "#EFE9DD"];
const letters = ["W", "O", "R", "K"];

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const totalScroll = track.scrollWidth - window.innerWidth + 160;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${totalScroll}`,
          scrub: 0.7,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      // Horizontal glide of project cards
      tl.to(track, { x: -totalScroll, ease: "none", duration: 1 }, 0);

      // Counter-scrolling giant background letter rows
      gsap.utils.toArray<HTMLElement>(".marquee-row").forEach((row, i) => {
        tl.to(
          row,
          { x: i % 2 === 0 ? "-18%" : "18%", ease: "none", duration: 1 },
          0
        );
      });

      // Dynamic section background + text color shifts per project
      const step = 1 / projectsData.length;
      projectsData.forEach((_, i) => {
        if (i === 0) return;
        tl.to(
          section,
          {
            backgroundColor: bgPalette[i % bgPalette.length],
            color: textPalette[i % textPalette.length],
            duration: step * 0.45,
            ease: "power1.inOut",
          },
          i * step - step * 0.25
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-forest text-linen min-h-screen flex flex-col justify-center overflow-hidden py-20 md:py-0 transition-colors"
    >
      {/* 4 stacked counter-scrolling giant marquee rows */}
      <div className="pointer-events-none select-none absolute inset-0 flex flex-col justify-between py-6 overflow-hidden opacity-[0.08]">
        {letters.map((letter, idx) => (
          <div
            key={letter}
            className="marquee-row whitespace-nowrap text-[19vh] font-black leading-[0.82] tracking-tighter will-change-transform"
          >
            {letter.repeat(18)}
          </div>
        ))}
      </div>

      {/* Header pill */}
      <div className="relative z-10 px-5 md:px-12 mb-8 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-current/25 text-xs font-bold uppercase tracking-[0.2em]">
          The Work · {projectsData.length} Projects
        </span>
      </div>

      {/* Horizontal card track on desktop, vertical stack on mobile */}
      <div
        ref={trackRef}
        className="relative z-10 flex flex-col md:flex-row gap-6 md:gap-10 px-5 md:px-14 md:w-max will-change-transform"
      >
        {projectsData.map((project, index) => (
          <article
            key={project.id}
            className="w-full md:w-[460px] shrink-0 rounded-3xl p-7 md:p-9 bg-linen text-forest border border-forest/15 shadow-2xl flex flex-col justify-between min-h-[340px]"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-forest/65 mb-4">
                <span>0{index + 1}</span>
                <span>{project.category}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black tracking-tight">
                {project.title}
              </h3>
              <p className="mt-4 text-sm md:text-base text-forest/80 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-8">
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-sage text-forest text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest text-linen text-xs font-bold hover:opacity-85 transition-opacity"
                  >
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-forest/25 text-forest text-xs font-bold hover:bg-sage transition-colors"
                  >
                    <FaGithub size={14} /> Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}