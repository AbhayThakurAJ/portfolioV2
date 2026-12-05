"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, Compass, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

const FOOTER_NAV = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState<string>("--:--:--");
  const [emailCopied, setEmailCopied] = useState(false);

  // Live IST clock (client-only to avoid hydration mismatch)
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scroll parallax for the oversized wordmark
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const wordmarkY = useTransform(smoothScroll, [0, 1], [44, 0]);
  const wordmarkScale = useTransform(smoothScroll, [0, 1], [0.96, 1]);

  // Interactive cursor spotlight across the wordmark stage
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 30 });
  const spotlightMask = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.45) 42%, rgba(0,0,0,0) 78%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-999);
    mouseY.set(-999);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFooterEmailClick = async () => {
    const copied = await copyToClipboard(PORTFOLIO_PROFILE.email);
    if (copied) {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    }
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}`;
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-neutral-200 bg-[#FAFAFA] pt-20 pb-8 dark:border-neutral-800/80 dark:bg-[#0A0A0A]"
    >
      {/* Subtle fading editorial grid background */}
      <div
        aria-hidden="true"
        className="editorial-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:linear-gradient(to_bottom,transparent_0%,black_35%,black_100%)]"
      />

      {/* Tier 1: Architectural Directory & Live Telemetry */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 md:gap-8">
          {/* Brand + Live IST Status */}
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-300 bg-white/90 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0A0A0A] opacity-50 dark:bg-[#FAFAFA]" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
                </span>
                <span>Noida, IN</span>
                <span className="text-neutral-400">·</span>
                <span className="tabular-nums">{istTime} IST</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl dark:text-[#FAFAFA]">
                {PORTFOLIO_PROFILE.fullName}
              </h3>
              <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                Software &amp; AI Engineer crafting analytical platforms,
                LLM-powered workflows, and clean full-stack systems.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-neutral-500">
              <Compass className="h-3.5 w-3.5" />
              <span>28.5355° N, 77.3910° E</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
              Index
            </div>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-neutral-400 dark:hover:text-[#FAFAFA]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Back to Top Column */}
          <div className="flex flex-col justify-between md:col-span-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                Channels
              </div>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleFooterEmailClick}
                  title={`Copy & email ${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                    </>
                  )}
                </button>
                <a
                  href={PORTFOLIO_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            <div className="mt-8 md:mt-0 md:flex md:justify-end">
              <motion.button
                type="button"
                onClick={scrollToTop}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-5 py-2.5 font-mono text-xs font-medium text-[#FAFAFA] transition-opacity hover:opacity-85 dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Tier 2: Interactive Spotlight & Parallax Signature Wordmark */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative mx-auto mt-2 max-w-7xl overflow-hidden border-y border-neutral-200/80 py-6 select-none sm:py-10 dark:border-neutral-800/80"
      >
        <motion.div
          style={{ y: wordmarkY, scale: wordmarkScale }}
          className="relative flex items-center justify-center"
        >
          {/* Base subtle editorial watermark */}
          <span
            aria-hidden="true"
            className="block text-center text-[15.2vw] font-black leading-[0.82] tracking-[-0.06em] text-[#0A0A0A]/[0.065] sm:text-[13.8vw] dark:text-[#FAFAFA]/[0.065]"
          >
            ABHAYJEET
          </span>

          {/* Interactive cursor-illuminated sharp layer */}
          <motion.span
            aria-hidden="true"
            style={{
              WebkitMaskImage: spotlightMask,
              maskImage: spotlightMask,
            }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center text-center text-[15.2vw] font-black leading-[0.82] tracking-[-0.06em] text-[#0A0A0A] sm:text-[13.8vw] dark:text-[#FAFAFA]"
          >
            ABHAYJEET
          </motion.span>
        </motion.div>
      </div>

      {/* Tier 3: Clean Colophon Baseline */}
      <div className="relative z-10 mx-auto mt-6 flex max-w-6xl flex-col items-start justify-between gap-2 px-6 font-mono text-[11px] text-neutral-500 sm:flex-row sm:items-center sm:px-10 dark:text-neutral-400">
        <span>© {new Date().getFullYear()} {PORTFOLIO_PROFILE.fullName}</span>
        <span>{PORTFOLIO_PROFILE.location}</span>
      </div>
    </footer>
  );
}
