"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface WaveDividerProps {
  topColor: string;
  bottomColor: string;
  flip?: boolean;
}

export default function WaveDivider({
  topColor,
  bottomColor,
  flip = false,
}: WaveDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const svg = containerRef.current?.querySelector("svg");
      if (!svg) return;

      gsap.fromTo(
        svg,
        { xPercent: flip ? 2 : -2 },
        {
          xPercent: flip ? -2 : 2,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [flip]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full overflow-hidden leading-none -mt-px -mb-px"
      style={{ backgroundColor: topColor }}
    >
      <div className={flip ? "scale-x-[-1]" : ""}>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="w-[108%] -ml-[4%] h-[55px] md:h-[90px] block"
        >
          <path
            d="M0,64 C240,120 480,0 720,56 C960,112 1200,16 1440,68 L1440,120 L0,120 Z"
            fill={bottomColor}
          />
        </svg>
      </div>
    </div>
  );
}
