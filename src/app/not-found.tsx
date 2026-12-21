import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import NotFoundMascot from "@/components/NotFoundMascot";

export const metadata: Metadata = {
  title: "404 — Page Not Found | Maimunah Tabassum",
  description:
    "This page took a wrong turn somewhere after localhost. Head back to the portfolio home.",
};

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`pointer-events-none ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d="M12 0c.7 6.8 4.5 10.6 12 12-7.5 1.4-11.3 5.2-12 12-.7-6.8-4.5-10.6-12-12C7.5 10.6 11.3 6.8 12 0Z" />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-forest text-linen">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="nf-backdrop-glow absolute inset-0" />
        <div className="nf-backdrop-grid absolute inset-0" />
        <div className="nf-backdrop-vignette absolute inset-0" />
      </div>

      {/* Minimal top bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 sm:px-8 md:py-7">
        <Link
          href="/"
          className="rounded-full text-lg font-black tracking-tight text-linen transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/70 focus-visible:ring-offset-4 focus-visible:ring-offset-forest"
        >
          MAIMUNAH<span className="text-sage">.</span>
        </Link>
        <span className="inline-flex items-center gap-2 rounded-full border border-sage/20 bg-sage/[0.06] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-sage/85 sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
          Error 404
        </span>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pb-10 pt-2 text-center sm:px-8 sm:pb-12">
        <h1 className="sr-only">404 — Page not found</h1>

        <p className="nf-enter text-2xl font-black tracking-tight text-linen sm:text-3xl md:text-4xl">
          Nope<span className="text-sage">!</span>
        </p>

        <div className="relative mt-4 flex items-center justify-center sm:mt-5 md:mt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[min(94vw,46rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage/[0.09]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-square w-[min(68vw,32rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sage/[0.12]"
          />
          <Sparkle className="nf-twinkle absolute -top-2 right-[6%] z-10 hidden h-4 w-4 text-sage/55 md:block" />
          <Sparkle className="nf-twinkle nf-twinkle-late absolute bottom-[14%] left-[4%] z-10 hidden h-3 w-3 text-sage/40 md:block" />

          <div
            className="nf-stage-enter relative z-10 flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="nf-digit nf-digit-left">4</span>
            <div className="nf-mascot relative z-10 shrink-0">
              <NotFoundMascot />
            </div>
            <span className="nf-digit nf-digit-right">4</span>
          </div>
        </div>

        <p className="nf-enter nf-delay-1 mx-auto mt-2 max-w-[21rem] text-balance text-sm leading-relaxed text-linen/80 sm:mt-4 sm:max-w-xl sm:text-base md:text-lg">
          This page took a wrong turn somewhere after{" "}
          <code className="font-mono text-[0.9em] font-semibold tracking-tight text-linen">
            localhost
          </code>
          .{" "}
          <br className="hidden sm:block" />
          Let&apos;s get you back to solid ground.
        </p>

        <div className="nf-enter nf-delay-2 mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-linen px-6 py-3 text-sm font-bold text-forest transition-colors hover:bg-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]"
          >
            <ArrowLeft
              size={16}
              strokeWidth={2.4}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            Back to home
          </Link>
          <Link
            href="/#work"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-sage/35 bg-sage/[0.04] px-6 py-3 text-sm font-semibold text-linen transition-colors hover:border-sage/60 hover:bg-sage/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-forest sm:w-auto sm:px-7 sm:py-3.5 sm:text-[15px]"
          >
            Explore my work
            <ArrowUpRight
              size={16}
              strokeWidth={2.4}
              className="text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* Footer meta */}
      <footer className="nf-enter nf-delay-3 relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 pb-6 text-[11px] tracking-wide text-sage/55 sm:flex-row sm:px-8 sm:pb-7">
        <span>Full-Stack Developer · Sylhet, Bangladesh</span>
        <span>© 2026 Maimunah Tabassum</span>
      </footer>
    </main>
  );
}
