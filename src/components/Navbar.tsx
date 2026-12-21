"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Process", href: "#process" },
  { label: "Toolbox", href: "#toolbox" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          navRef.current?.classList.toggle("nav-compact", self.scroll() > 32);
        },
      });

      if (window.scrollY > 32) {
        navRef.current?.classList.add("nav-compact");
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4">
      <nav
        ref={navRef}
        className="nav-shell max-w-6xl mx-auto flex items-center justify-between bg-forest/95 text-linen rounded-full px-5 py-3 shadow-lg border border-sage/20 backdrop-blur-sm"
      >
        <a href="#hero" className="font-black tracking-tight text-lg">
          MAIMUNAH<span className="text-sage">.</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-linen/80 hover:text-linen transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center px-4 py-1.5 rounded-full bg-linen text-forest text-sm font-semibold hover:bg-sage transition-colors"
        >
          Let&apos;s Talk
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-linen p-1"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="nav-dropdown md:hidden mt-2 max-w-6xl mx-auto bg-forest text-linen rounded-2xl p-4 flex flex-col gap-3 border border-sage/20 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-1.5 px-2 rounded-lg hover:bg-sage/10 text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex items-center justify-center px-4 py-2 rounded-full bg-linen text-forest text-sm font-semibold hover:bg-sage transition-colors"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
