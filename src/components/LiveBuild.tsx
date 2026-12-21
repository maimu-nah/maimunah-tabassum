"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const buildSteps = [
  {
    step: "01",
    label: "Architecture",
    title: "Structured from the ground up.",
    desc: "Clean Next.js App Router layout paired with typed TypeScript components and reusable UI blocks.",
  },
  {
    step: "02",
    label: "Data Layer",
    title: "PostgreSQL & Prisma ready.",
    desc: "Normalized relational schema so every project, skill, and education entry can be edited live.",
  },
  {
    step: "03",
    label: "Motion Engine",
    title: "Scroll-choreographed depth.",
    desc: "GSAP ScrollTrigger timelines synced with Lenis smooth scroll for silky 60fps transitions.",
  },
  {
    step: "04",
    label: "Admin Control",
    title: "Manage everything privately.",
    desc: "Protected /admin dashboard for instant updates without redeploying code.",
  },
];

export default function LiveBuild() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200",
          scrub: 0.7,
          pin: true,
          onUpdate: (self) => {
            const idx = Math.min(
              buildSteps.length - 1,
              Math.floor(self.progress * buildSteps.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      // 3D exploded perspective separation
      tl.to(".layer-back", { x: -45, y: -32, rotation: -6, ease: "none" }, 0)
        .to(".layer-mid", { x: 0, y: 0, scale: 1.03, ease: "none" }, 0)
        .to(".layer-front", { x: 65, y: 40, rotation: 6, ease: "none" }, 0)
        .to(".build-progress", { scaleX: 1, ease: "none" }, 0);
    });

    return () => mm.revert();
  }, []);

  const current = buildSteps[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="bg-forest text-linen min-h-screen flex items-center py-20 px-5 md:px-12 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: 3D Exploded Device Layers */}
        <div className="lg:col-span-7 flex items-center justify-center min-h-[320px] md:min-h-[400px] [perspective:1200px]">
          <div className="relative w-full max-w-md h-64 md:h-72 [transform:rotateY(14deg)_rotateX(8deg)]">
            {/* Back Layer */}
            <div className="layer-back absolute inset-0 rounded-3xl bg-sage/20 border border-sage/35 p-6 backdrop-blur-sm">
              <span className="text-[10px] font-bold uppercase tracking-widest text-sage">
                Database · PostgreSQL
              </span>
            </div>

            {/* Middle Layer */}
            <div className="layer-mid absolute inset-0 rounded-3xl bg-sage text-forest border border-forest/20 p-6 shadow-2xl flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                  API &amp; Logic
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-forest" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-3/4 rounded-full bg-forest/20" />
                <div className="h-3 w-1/2 rounded-full bg-forest/15" />
              </div>
            </div>

            {/* Front Layer */}
            <div className="layer-front absolute -bottom-4 -right-2 w-44 md:w-52 rounded-2xl bg-linen text-forest border border-forest/15 p-4 shadow-2xl">
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-65">
                Live UI
              </span>
              <p className="mt-1 text-sm font-black">Step {current.step}</p>
              <p className="text-[11px] opacity-75 mt-0.5">{current.label}</p>
            </div>
          </div>
        </div>

        {/* Right: Step Details */}
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-sage/80">
            Inside a Live Build · {current.step} / 0{buildSteps.length}
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-black tracking-tight leading-tight">
            {current.title}
          </h2>
          <p className="mt-4 text-sm md:text-base text-linen/80 leading-relaxed">
            {current.desc}
          </p>

          {/* Scrubbed Progress Bar */}
          <div className="mt-8 h-1.5 w-full bg-sage/20 rounded-full overflow-hidden">
            <div className="build-progress h-full w-full bg-linen origin-left scale-x-[0.25]" />
          </div>
        </div>
      </div>
    </section>
  );
}