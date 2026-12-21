"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Heading reveal + connector line draw
    mm.add("(min-width: 0px)", () => {
      gsap.fromTo(
        ".process-head",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 84%",
            end: "top 56%",
            scrub: 0.7,
          },
        }
      );

      const path = sectionRef.current?.querySelector<SVGPathElement>(".process-path");
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        });
      }
    });

    // Desktop: reveal cards one by one as the user scrolls
    mm.add("(min-width: 1024px)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".process-track",
          start: "top 88%",
          end: "bottom 55%",
          scrub: 0.7,
        },
      });

      tl.fromTo(
        ".process-pill",
        { y: 42, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.65,
          ease: "power2.out",
        }
      );
    });

    // Mobile / tablet: each card reveals as it scrolls into view
    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".process-pill").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 36, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              end: "top 72%",
              scrub: 0.5,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);
  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-linen text-forest py-20 md:py-28 px-5 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="process-head text-center mb-10 md:mb-12">
          <span className="block text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
            How I Build
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">
            From Idea to Launch
          </h2>
        </div>

        <div className="relative">
          {/* Flowing SVG connector that follows the staggered cards (desktop) */}
          <svg
            viewBox="0 0 1100 90"
            fill="none"
            className="hidden lg:block absolute top-0 left-0 w-full h-[90px] pointer-events-none"
            preserveAspectRatio="none"
          >
            <path
              d="M 104 48 C 196 48, 235 0, 327 0 C 419 0, 458 48, 550 48 C 642 48, 681 0, 773 0 C 865 0, 904 48, 996 48"
              stroke="#1E2B24"
              strokeOpacity="0.14"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M 104 48 C 196 48, 235 0, 327 0 C 419 0, 458 48, 550 48 C 642 48, 681 0, 773 0 C 865 0, 904 48, 996 48"
              stroke="#1E2B24"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="1200"
              className="process-path"
            />
          </svg>

          <div className="process-track relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4">
            {processSteps.map((step, index) => (
              <div
                key={step.number}
                className={`process-pill min-w-0 rounded-2xl bg-sage px-4 py-3 border border-forest/10 lg:self-start ${
                  index % 2 === 0 ? "lg:mt-12" : "lg:mt-0"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-forest px-1.5 text-[10px] font-bold leading-none text-linen">
                    {step.number}
                  </span>
                  <h3 className="text-sm font-extrabold tracking-tight text-forest">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-1.5 whitespace-nowrap overflow-hidden text-ellipsis text-[11px] font-medium leading-none text-forest/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
