"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { experienceData } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

const pad2 = (value: number) => String(value).padStart(2, "0");

const displayPeriod = (period: string) =>
  /\[|month year/i.test(period) ? "Previous role" : period;

const panelItemsSelector = ".exp-reveal, .exp-row";

const emptySubscribe = () => () => {};
const useIsHydrated = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const displayedIndexRef = useRef(0);
  const switchTlRef = useRef<gsap.core.Timeline | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isHydrated = useIsHydrated();

  const total = experienceData.length;

  // Only collapse panels into a single stacked cell when JS is running.
  // Without JS every chapter stays visible in normal flow.
  const setSectionNode = useCallback((node: HTMLElement | null) => {
    sectionRef.current = node;
    if (node) node.classList.add("exp-js");
  }, []);

  // Entrance choreography + backdrop drift
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 1024px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { desktop, reduce } = context.conditions as {
          desktop: boolean;
          reduce: boolean;
        };

        if (reduce) return;

        const header = section.querySelector<HTMLElement>(".exp-header");
        const headerItems = gsap.utils.toArray<HTMLElement>(
          ".exp-header-item",
          section
        );
        const shell = section.querySelector<HTMLElement>(".exp-shell");
        const backdrop = section.querySelector<HTMLElement>(".exp-backdrop");
        const firstPanel = section.querySelector<HTMLElement>(".exp-panel");
        const firstItems = firstPanel
          ? gsap.utils.toArray<HTMLElement>(panelItemsSelector, firstPanel)
          : [];

        if (header) {
          gsap.fromTo(
            headerItems,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: desktop ? 0.7 : 0.55,
              stagger: 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: header, start: "top 88%", once: true },
            }
          );
        }

        if (shell) {
          const intro = gsap.timeline({
            scrollTrigger: { trigger: shell, start: "top 86%", once: true },
          });

          intro
            .fromTo(
              shell,
              { y: 36, opacity: 0, scale: 0.985 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: desktop ? 0.8 : 0.6,
                ease: "power3.out",
              },
              0
            )
            .fromTo(
              firstItems,
              { y: 14, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.42,
                stagger: 0.045,
                ease: "power2.out",
              },
              0.2
            );
        }

        if (backdrop) {
          gsap.fromTo(
            backdrop,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  // Chapter switch transition
  useEffect(() => {
    const fromIndex = displayedIndexRef.current;
    if (fromIndex === activeIndex) return;

    const section = sectionRef.current;
    if (!section) return;

    const panels = gsap.utils.toArray<HTMLElement>(".exp-panel", section);
    const outgoing = panels[fromIndex];
    const incoming = panels[activeIndex];

    displayedIndexRef.current = activeIndex;
    switchTlRef.current?.kill();
    switchTlRef.current = null;

    if (!incoming) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !outgoing) {
      panels.forEach((panel, i) => {
        const isOn = i === activeIndex;
        gsap.set(panel, {
          autoAlpha: isOn ? 1 : 0,
          pointerEvents: isOn ? "auto" : "none",
          zIndex: isOn ? 2 : 1,
          x: 0,
          clipPath: "none",
        });
      });
      return;
    }

    // Make sure any panel left mid-transition is reset
    panels.forEach((panel, i) => {
      if (i !== activeIndex && i !== fromIndex) {
        gsap.set(panel, {
          autoAlpha: 0,
          pointerEvents: "none",
          zIndex: 1,
          x: 0,
          clipPath: "none",
        });
      }
    });

    const incomingItems = gsap.utils.toArray<HTMLElement>(
      panelItemsSelector,
      incoming
    );

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(outgoing, {
          zIndex: 1,
          pointerEvents: "none",
          x: 0,
          clipPath: "none",
        });
        switchTlRef.current = null;
      },
    });

    switchTlRef.current = tl;

    tl.set(outgoing, { clipPath: "none", zIndex: 1 }, 0)
      .to(outgoing, { autoAlpha: 0, x: -18, duration: 0.22, ease: "power2.in" }, 0)
      .set(
        incoming,
        { autoAlpha: 1, zIndex: 2, pointerEvents: "auto", x: 0 },
        0.14
      )
      .fromTo(
        incoming,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.62, ease: "expo.out" },
        0.14
      )
      .fromTo(
        incomingItems,
        { y: 15, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.045,
          ease: "power2.out",
          clearProps: "transform,opacity",
        },
        0.2
      );

    return () => {
      switchTlRef.current?.kill();
      switchTlRef.current = null;
    };
  }, [activeIndex]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        nextIndex = (index + 1) % total;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        nextIndex = (index - 1 + total) % total;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = total - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    if (nextIndex === null || nextIndex === index) return;

    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="experience"
      ref={setSectionNode}
      aria-labelledby="experience-heading"
      className="relative overflow-hidden bg-sage px-5 py-10 text-forest md:px-10 md:py-20"
    >
      <div aria-hidden="true" className="exp-backdrop" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <header className="exp-header flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="exp-header-item inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.25em] text-forest/65">
              <span className="h-px w-6 bg-forest/45" />
              Experience · Work Log
            </span>
            <h2
              id="experience-heading"
              className="exp-header-item mt-3 text-3xl font-black leading-[0.95] tracking-[-0.04em] sm:text-4xl md:text-5xl"
            >
              The Work Ledger<span className="text-forest/35">.</span>
            </h2>
          </div>
          <p className="exp-header-item hidden max-w-xs text-xs leading-relaxed text-forest/65 sm:block sm:pb-1 sm:text-right md:text-sm">
            A short index of roles and shipped work. Open a chapter to read it.
          </p>
        </header>

        {/* Compact split panel */}
        <div className="exp-shell mt-5 grid overflow-hidden rounded-[1.75rem] border border-forest/15 bg-linen shadow-[0_30px_70px_-42px_rgba(30,43,36,0.45)] md:mt-8 lg:grid-cols-12">
          {/* Left: dark chapter index */}
          <div className="relative flex flex-col overflow-hidden bg-forest p-4 text-linen sm:p-6 lg:col-span-5 lg:p-7 xl:col-span-4">
            <div className="flex items-center justify-between gap-4 lg:block">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-sage/60">
                Chapter index
              </span>
              <div className="flex items-end gap-2 lg:mt-3">
                <div className="exp-digit-window overflow-hidden pr-1 text-3xl font-black leading-none tracking-[-0.05em] sm:text-4xl lg:text-[5rem] lg:tracking-[-0.075em]">
                  <div
                    className="exp-digit-track"
                    style={{
                      transform: `translateY(-${
                        (activeIndex * 100) / Math.max(total, 1)
                      }%)`,
                    }}
                  >
                    {experienceData.map((exp, idx) => (
                      <span
                        key={exp.id}
                        className="block h-[1em] leading-none"
                      >
                        {pad2(idx + 1)}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="pb-0.5 text-xs font-black tracking-tight text-sage/40 lg:pb-2 lg:text-base">
                  / {pad2(total)}
                </span>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Experience chapters"
              className="mt-3.5 grid grid-cols-2 gap-2 lg:mt-6 lg:flex lg:flex-col lg:gap-2.5"
            >
              {experienceData.map((exp, idx) => {
                const isTabActive = activeIndex === idx;

                return (
                  <button
                    key={exp.id}
                    ref={(node) => {
                      tabRefs.current[idx] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`exp-tab-${exp.id}`}
                    aria-selected={isTabActive}
                    aria-controls={`exp-panel-${exp.id}`}
                    tabIndex={isTabActive ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(event) => handleTabKeyDown(event, idx)}
                    className={`group/tab relative w-full rounded-2xl px-3 py-2.5 text-left transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-forest lg:px-4 lg:py-3.5 ${
                      isTabActive
                        ? "bg-linen text-forest"
                        : "border border-sage/15 text-linen/65 hover:border-sage/35 hover:bg-sage/[0.06] hover:text-linen"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-black tracking-[0.2em] ${
                          isTabActive ? "text-forest/45" : "text-sage/45"
                        }`}
                      >
                        {pad2(idx + 1)}
                      </span>
                      {exp.status === "Active" ? (
                        <span
                          className={`inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.16em] ${
                            isTabActive ? "text-forest/60" : "text-sage/60"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isTabActive
                                ? "exp-live-dot bg-current text-forest"
                                : "bg-sage/50"
                            }`}
                          />
                          <span className="hidden sm:inline">Active</span>
                        </span>
                      ) : (
                        <span
                          className={`hidden text-[9px] font-black uppercase tracking-[0.16em] sm:inline ${
                            isTabActive ? "text-forest/40" : "text-sage/35"
                          }`}
                        >
                          Completed
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-2.5">
                      <div className="min-w-0">
                        <span className="block truncate text-[15px] font-black leading-tight tracking-[-0.02em] lg:text-lg">
                          {exp.company}
                        </span>
                        <span
                          className={`mt-0.5 hidden truncate text-[11px] font-semibold lg:block ${
                            isTabActive ? "text-forest/60" : "text-linen/50"
                          }`}
                        >
                          {exp.role}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`hidden h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 lg:flex ${
                          isTabActive
                            ? "bg-forest text-linen"
                            : "border border-sage/20 text-sage/60 group-hover/tab:border-sage/40 group-hover/tab:text-linen"
                        }`}
                      >
                        <ArrowRight
                          size={14}
                          strokeWidth={2.5}
                          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/tab:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <span className="mt-auto hidden pt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-sage/35 lg:block">
              Select a chapter to switch
            </span>
          </div>

          {/* Right: stacked chapter panels */}
          <div className="exp-panels min-w-0 bg-linen lg:col-span-7 xl:col-span-8">
            {experienceData.map((exp, idx) => {
              const isRoleActive = exp.status === "Active";

              return (
                <article
                  key={exp.id}
                  id={`exp-panel-${exp.id}`}
                  role="tabpanel"
                  aria-labelledby={`exp-tab-${exp.id}`}
                  aria-hidden={isHydrated ? activeIndex !== idx : undefined}
                  tabIndex={0}
                  className="exp-panel relative p-4 sm:p-7 lg:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="exp-panel-mark pointer-events-none absolute -right-2 -top-8 select-none text-[9rem] font-black leading-none tracking-[-0.08em] text-forest/[0.04] sm:text-[11rem]"
                  >
                    {pad2(idx + 1)}
                  </span>

                  <div className="relative">
                    <div className="exp-reveal flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] ${
                          isRoleActive
                            ? "bg-forest text-linen"
                            : "border border-forest/15 text-forest/60"
                        }`}
                      >
                        {isRoleActive && (
                          <span className="exp-live-dot h-1.5 w-1.5 rounded-full bg-current text-sage" />
                        )}
                        {exp.status}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest/45 sm:text-[11px]">
                        {displayPeriod(exp.period)}
                      </span>
                    </div>

                    <h3 className="exp-reveal mt-4 text-2xl font-black leading-[1.02] tracking-[-0.035em] sm:text-3xl md:text-[2.35rem]">
                      {exp.role}
                    </h3>
                    <p className="exp-reveal mt-2 text-sm font-bold text-forest/50 md:text-[15px]">
                      @ {exp.company}
                    </p>

                    <p className="exp-reveal mt-3 text-sm leading-relaxed text-forest/75">
                      {exp.summary}
                    </p>

                    <div className="exp-reveal mt-4 flex items-center justify-between gap-4 border-t border-forest/10 pt-3.5">
                      <span className="text-[10px] font-black uppercase tracking-[0.22em] text-forest/45">
                        On the ledger
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-forest/35">
                        {pad2(exp.highlights.length)} entries
                      </span>
                    </div>

                    <ul className="mt-1.5">
                      {exp.highlights.map((item, entryIdx) => (
                        <li
                          key={entryIdx}
                          className="exp-row group/row relative grid grid-cols-[1.5rem_1fr] gap-3 py-2 sm:grid-cols-[2rem_1fr] sm:gap-3.5"
                        >
                          <span className="pt-0.5 text-[10px] font-black tracking-[0.18em] text-forest/35 transition-colors duration-300 group-hover/row:text-forest/70">
                            {pad2(entryIdx + 1)}
                          </span>
                          <span className="text-[13px] font-medium leading-relaxed text-forest/85 transition-[transform,color] duration-300 motion-safe:group-hover/row:translate-x-0.5 group-hover/row:text-forest md:text-sm">
                            {item}
                          </span>
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 right-0 h-px bg-forest/10"
                          />
                        </li>
                      ))}
                    </ul>

                    <div className="exp-reveal mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="mr-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-forest/45">
                        Stack
                      </span>
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-forest/10 bg-sage/70 px-3 py-1 text-[11px] font-bold text-forest transition-colors duration-300 hover:border-forest hover:bg-forest hover:text-linen"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
