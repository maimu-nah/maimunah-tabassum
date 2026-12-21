"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Code2 } from "lucide-react";
import { profileData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-scrubbed reveal for copy blocks
      gsap.fromTo(
        ".about-reveal",
        { y: 44, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          stagger: 0.16,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "top 38%",
            scrub: 0.8,
          },
        }
      );

      // Profile card clip reveal
      gsap.fromTo(
        ".about-card",
        { clipPath: "inset(14% 0% 14% 0% round 1.5rem)", y: 40 },
        {
          clipPath: "inset(0% 0% 0% 0% round 1.5rem)",
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-card",
            start: "top 88%",
            end: "top 48%",
            scrub: 0.8,
          },
        }
      );

      // Monogram badge tilts on scroll
      gsap.fromTo(
        ".about-badge",
        { rotate: -5 },
        {
          rotate: 7,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      // Stat rings draw with scroll
      gsap.fromTo(
        ".stat-ring",
        { strokeDashoffset: 320 },
        {
          strokeDashoffset: 0,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: ".stats-row",
            start: "top 90%",
            end: "top 48%",
            scrub: 0.7,
          },
        }
      );

      // Stat number counters
      const counters = gsap.utils.toArray<HTMLElement>(".stat-value");
      counters.forEach((el) => {
        const raw = el.dataset.value ?? "";
        const match = raw.match(/^(\D*)(\d+)(\D*)$/);
        if (!match) return;
        const prefix = match[1];
        const digits = match[2];
        const suffix = match[3];
        const target = parseInt(digits, 10);
        const pad = digits.length;
        const counter = { value: 0 };

        gsap.to(counter, {
          value: target,
          ease: "none",
          scrollTrigger: {
            trigger: ".stats-row",
            start: "top 90%",
            end: "top 48%",
            scrub: 0.7,
          },
          onUpdate: () => {
            const current = Math.round(counter.value);
            el.textContent = `${prefix}${String(current).padStart(pad, "0")}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-linen text-forest py-20 md:py-28 px-5 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Monogram & Quick Info Card */}
          <div className="lg:col-span-5">
            <div className="about-card rounded-3xl bg-sage p-8 md:p-10 border border-forest/10">
              <div className="about-badge w-20 h-20 rounded-2xl bg-forest text-linen flex items-center justify-center font-black text-3xl tracking-tight mb-6">
                {profileData.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <h3 className="text-2xl font-extrabold text-forest">
                {profileData.name}
              </h3>
              <p className="text-forest/75 font-medium mt-1">
                {profileData.role}
              </p>

              <div className="mt-6 pt-6 border-t border-forest/15 flex flex-col gap-3 text-sm font-medium text-forest/85">
                <div className="flex items-center gap-2.5">
                  <MapPin size={16} className="text-forest" />
                  <span>{profileData.location}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Code2 size={16} className="text-forest" />
                  <span>Next.js • TypeScript • PostgreSQL</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bio + Animated Stats */}
          <div className="lg:col-span-7">
            <span className="about-reveal block text-xs font-bold uppercase tracking-[0.2em] text-forest/65">
              About Me
            </span>
            <h2 className="about-reveal mt-3 text-3xl md:text-5xl font-black tracking-tight leading-tight">
              Turning ideas into fast, clean web products.
            </h2>
            <p className="about-reveal mt-5 text-base md:text-lg text-forest/80 leading-relaxed max-w-2xl">
              {profileData.aboutBio}
            </p>

            {/* Animated SVG Stat Rings */}
            <div className="about-reveal stats-row mt-10 grid grid-cols-3 gap-4 md:gap-8">
              {profileData.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-start">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 md:w-28 md:h-28">
                    <svg
                      viewBox="0 0 110 110"
                      className="absolute inset-0 w-full h-full -rotate-90"
                    >
                      <circle
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="#1E2B24"
                        strokeOpacity="0.12"
                        strokeWidth="4"
                      />
                      <circle
                        cx="55"
                        cy="55"
                        r="48"
                        fill="none"
                        stroke="#1E2B24"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="320"
                        className="stat-ring"
                      />
                    </svg>
                    <span
                      className="stat-value text-2xl md:text-3xl font-black text-forest"
                      data-value={stat.value}
                    >
                      {stat.value}
                    </span>
                  </div>
                  <span className="mt-2.5 text-xs md:text-sm font-semibold text-forest/75">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
