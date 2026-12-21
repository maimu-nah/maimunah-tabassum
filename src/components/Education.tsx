"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GraduationCap } from "lucide-react";
import { educationData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        ".edu-head",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            end: "top 55%",
            scrub: 0.7,
          },
        }
      );

      // Timeline line draws with scroll
      gsap.fromTo(
        ".edu-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ".edu-timeline",
            start: "top 78%",
            end: "bottom 72%",
            scrub: 0.7,
          },
        }
      );

      // Cards scrub into place
      gsap.fromTo(
        ".edu-card",
        { y: 56, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: ".edu-timeline",
            start: "top 82%",
            end: "bottom 62%",
            scrub: 0.8,
          },
        }
      );

      // Timeline dots pop in
      gsap.fromTo(
        ".edu-dot",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          stagger: 0.2,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: ".edu-timeline",
            start: "top 80%",
            end: "bottom 62%",
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="bg-sage text-forest py-20 md:py-28 px-5 md:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="edu-head block text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
            Education
          </span>
          <h2 className="edu-head mt-3 text-3xl md:text-5xl font-black tracking-tight">
            Academic Journey
          </h2>
        </div>

        <div className="edu-timeline relative pl-8 md:pl-12">
          {/* Background static track */}
          <div className="absolute left-2.5 md:left-4 top-2 bottom-2 w-0.5 bg-forest/15 rounded-full" />
          {/* Scroll-drawn active line */}
          <div className="edu-line absolute left-2.5 md:left-4 top-2 bottom-2 w-0.5 bg-forest rounded-full" />

          <div className="flex flex-col gap-8">
            {educationData.map((edu) => (
              <div key={edu.id} className="edu-card relative">
                {/* Timeline dot */}
                <div className="edu-dot absolute -left-[29px] md:-left-[41px] top-6 w-4 h-4 rounded-full bg-forest border-4 border-sage" />

                <div className="rounded-3xl bg-linen p-6 md:p-8 border border-forest/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-forest text-linen">
                      <GraduationCap size={13} />
                      {edu.period}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-extrabold text-forest">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm md:text-base font-semibold text-forest/75">
                    {edu.institution}
                  </p>
                  <p className="mt-3 text-sm md:text-base text-forest/80 leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
