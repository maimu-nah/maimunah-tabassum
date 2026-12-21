"use client";

import {
  useState,
  useEffect,
  useRef,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  Clock,
  FileText,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profileData, type SocialLink } from "@/data/mockData";

gsap.registerPlugin(ScrollTrigger);

type ContactTab = "hire" | "hello";

interface ContactRow {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

const tabs: { id: ContactTab; label: string }[] = [
  { id: "hire", label: "Hire Me" },
  { id: "hello", label: "Say Hello" },
];

const tabContent: Record<
  ContactTab,
  { title: string; text: string; icon: ReactNode; placeholder: string }
> = {
  hire: {
    title: "Let's work together",
    text: "Tell me a little about the project, the timeline, and what you need. I'll get back to you soon.",
    icon: <BriefcaseBusiness size={20} />,
    placeholder:
      "Tell me about your project, timeline, and what you're looking to build...",
  },
  hello: {
    title: "Just want to say hi?",
    text: "Happy to chat about tech, ideas, or anything interesting. No agenda needed.",
    icon: <MessageSquare size={20} />,
    placeholder:
      "What's on your mind? Happy to chat about tech, ideas, or anything else...",
  },
};

function socialIcon(label: string) {
  const key = label.toLowerCase();
  if (key.includes("github")) return <FaGithub size={18} />;
  if (key.includes("linkedin")) return <FaLinkedin size={18} />;
  return <Link2 size={18} />;
}

const formatSocialValue = (social: SocialLink) =>
  social.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Contact({ year }: { year: number }) {
  const [tab, setTab] = useState<ContactTab>("hello");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<ContactTab, HTMLButtonElement | null>>({
    hire: null,
    hello: null,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Respect reduced-motion: keep content visible, skip scroll choreography.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 45%",
            scrub: 0.6,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const contactRows: ContactRow[] = [
    {
      label: "Email",
      value: profileData.email,
      href: `mailto:${profileData.email}`,
      icon: <Mail size={19} />,
    },
    ...(profileData.phone
      ? [
          {
            label: "Phone",
            value: profileData.phone,
            href: `tel:${profileData.phone.replace(/[^\d+]/g, "")}`,
            icon: <Phone size={19} />,
          },
        ]
      : []),
    ...profileData.socials.map((social) => ({
      label: social.label,
      value: formatSocialValue(social),
      href: social.href,
      icon: socialIcon(social.label),
      external: true,
    })),
    ...(profileData.cvUrl
      ? [
          {
            label: "Resume",
            value: "View / Download CV",
            href: profileData.cvUrl,
            icon: <FileText size={19} />,
            external: true,
          },
        ]
      : []),
    {
      label: "Location",
      value: profileData.location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        profileData.location
      )}`,
      icon: <MapPin size={19} />,
      external: true,
    },
  ];

  const activeTab = tabContent[tab];
  const isHire = tab === "hire";

  const selectTab = (next: ContactTab) => {
    setTab(next);
    setStatus("idle");
    setFeedback("");
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    current: ContactTab
  ) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: ContactTab = current === "hire" ? "hello" : "hire";
    selectTab(next);
    tabRefs.current[next]?.focus();
  };

  const clearErrorOnEdit = () => {
    if (status === "error") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage || (isHire && !trimmedEmail)) {
      setStatus("error");
      setFeedback("Please fill in all required fields.");
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          message: trimmedMessage,
          topic: isHire ? "hire" : "hello",
          ...(trimmedEmail ? { email: trimmedEmail } : {}),
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        throw new Error(
          data?.error || "Something went wrong. Please try again."
        );
      }

      setStatus("success");
      setFeedback(
        "Thanks! Your message has been sent. I'll get back to you soon."
      );
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-sage/20 bg-linen/[0.04] px-4 py-3 text-base text-linen placeholder:text-sage/40 transition-colors focus:border-sage/60 focus:outline-none focus:ring-2 focus:ring-sage/15";
  const labelClass =
    "block text-[10px] font-bold uppercase tracking-[0.2em] text-sage/70";

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden bg-forest text-linen pt-20 md:pt-28 pb-10 px-5 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">
          {/* Left: heading & direct contact */}
          <div>
            <div className="contact-reveal">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.05]">
                <span className="block">Let&apos;s build</span>
                <span className="block italic text-sage">
                  something great
                </span>
              </h2>
            </div>

            <div className="contact-reveal mt-10 md:mt-12 border-t border-sage/15">
              {contactRows.map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  {...(row.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center gap-4 border-b border-sage/15 py-5 transition-colors hover:border-sage/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sage/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sage/15 bg-sage/[0.08] text-sage transition-colors group-hover:bg-sage/15">
                    {row.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-sage/55">
                      {row.label}
                    </span>
                    <span className="mt-1 block break-words text-[15px] font-bold tracking-tight text-linen transition-colors group-hover:text-sage sm:text-base">
                      {row.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-sage/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sage"
                  />
                </a>
              ))}
            </div>

            <div className="contact-reveal mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-sage/65">
              <span className="inline-flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-sage opacity-70 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                </span>
                {profileData.availability}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} className="text-sage/70" />
                Replies within 24–48 hours
              </span>
            </div>
          </div>

          {/* Right: tabbed form */}
          <div className="contact-reveal">
            <div
              role="tablist"
              aria-label="Contact options"
              className="grid grid-cols-2 gap-1 rounded-2xl border border-sage/15 bg-linen/[0.04] p-1"
            >
              {tabs.map((item) => {
                const active = tab === item.id;

                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[item.id] = node;
                    }}
                    id={`contact-tab-${item.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="contact-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => selectTab(item.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, item.id)}
                    className={`rounded-xl px-4 py-3 text-sm font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/60 ${
                      active
                        ? "bg-sage text-forest"
                        : "text-sage/70 hover:text-linen"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div
              id="contact-panel"
              role="tabpanel"
              aria-labelledby={`contact-tab-${tab}`}
            >
              <div className="mt-4 flex gap-4 rounded-2xl border border-sage/15 bg-sage/[0.07] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sage/15 text-sage">
                  {activeTab.icon}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-linen md:text-base">
                    {activeTab.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-sage/70 md:text-sm">
                    {activeTab.text}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      Your Name <span className="text-sage">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={100}
                      autoComplete="name"
                      value={name}
                      onChange={(event) => {
                        setName(event.target.value);
                        clearErrorOnEdit();
                      }}
                      placeholder="Jane Smith"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      Your Email {isHire && <span className="text-sage">*</span>}
                      {!isHire && (
                        <span className="font-medium normal-case tracking-normal text-sage/50">
                          {" "}
                          (optional)
                        </span>
                      )}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required={isHire}
                      maxLength={254}
                      autoComplete="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        clearErrorOnEdit();
                      }}
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    {isHire ? "Project Details" : "Message"}{" "}
                    <span className="text-sage">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    maxLength={5000}
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      clearErrorOnEdit();
                    }}
                    placeholder={activeTab.placeholder}
                    className={`${fieldClass} min-h-[132px] resize-y`}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-sage px-6 py-4 text-base font-extrabold text-forest transition-colors hover:bg-linen cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-linen focus-visible:ring-offset-2 focus-visible:ring-offset-forest disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                  <p
                    aria-live="polite"
                    role="status"
                    className={`mt-3 text-center text-[11px] ${
                      status === "error"
                        ? "text-red-300"
                        : status === "success"
                          ? "text-sage"
                          : "text-sage/50"
                    }`}
                  >
                    {feedback ||
                      "Goes straight to my inbox — no email app needed."}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Footer meta */}
        <div className="contact-reveal mt-16 md:mt-20 flex flex-col items-center justify-between gap-4 border-t border-sage/15 pt-6 text-xs text-sage/60 sm:flex-row">
          <span>
            © {year} {profileData.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span>Built with Next.js, TypeScript, GSAP &amp; Lenis</span>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 rounded-full px-1 text-sage/80 transition-colors hover:text-linen focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/60"
            >
              Back to top
              <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
