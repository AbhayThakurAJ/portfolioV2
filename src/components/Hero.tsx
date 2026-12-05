"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Terminal } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const CODE_BG_LINES = [
  "import sqlite3, pandas as pd",
  "from google import genai",
  "from sklearn.linear_model import OLS",
  "",
  "class HiringAnalyticsPipeline:",
  "    def __init__(self, db_path: str = 'star_schema_3nf.db'):",
  "        self.conn = sqlite3.connect(db_path)",
  "        self.postings = 652",
  "        self.skills_indexed = 2600",
  "",
  "    def detect_outliers_iqr(self, df: pd.DataFrame) -> pd.DataFrame:",
  "        q1, q3 = df['salary'].quantile([0.25, 0.75])",
  "        iqr = q3 - q1",
  "        return df[df['salary'].between(q1 - 1.5 * iqr, q3 + 1.5 * iqr)]",
  "",
  "async def generate_roadmap(profile: dict) -> dict:",
  "    client = genai.Client()",
  "    prompt = f'Build milestone roadmap for {profile[\"goal\"]}'",
  "    return client.models.generate_content(model='gemini-2.5-flash', contents=prompt)",
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  // Portrait glides & scales smoothly as user scrolls from Hero into About
  const portraitScale = useTransform(smoothProgress, [0, 0.55, 1], [0.94, 1.02, 1]);
  const portraitY = useTransform(smoothProgress, [0, 1], [-18, 0]);
  const portraitRotate = useTransform(smoothProgress, [0, 0.5, 1], [-2, 0.5, 0]);
  const heroTextY = useTransform(smoothProgress, [0, 0.6], [0, 48]);
  const heroTextOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0.25]);

  return (
    <div id="top" ref={containerRef} className="relative">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden border-b border-neutral-200 px-6 pt-28 pb-16 sm:px-10 dark:border-neutral-800/80">
        {/* Subtle low-opacity syntax-highlighted code background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
          <div className="editorial-grid absolute inset-0 opacity-60" />
          <div className="mx-auto flex h-full max-w-6xl items-center justify-end px-6">
            <pre className="font-mono text-[11px] leading-relaxed text-neutral-900 opacity-[0.06] sm:text-xs md:text-sm dark:text-neutral-100 dark:opacity-[0.07]">
              {CODE_BG_LINES.map((line, i) => (
                <div key={i} className="flex gap-4">
                  <span className="w-6 text-right opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{line || " "}</span>
                </div>
              ))}
            </pre>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#FAFAFA] dark:to-[#0A0A0A]" />
        </div>

        <motion.div
          style={{ y: heroTextY, opacity: heroTextOpacity }}
          className="relative z-10 mx-auto w-full max-w-6xl"
        >
          {/* Top micro status bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-300">
              <Terminal className="h-3 w-3" />
              {PORTFOLIO_PROFILE.fullName}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              <MapPin className="h-3 w-3" />
              {PORTFOLIO_PROFILE.location}
            </span>
          </motion.div>

          {/* Oversized Hero Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="max-w-5xl text-[clamp(2.4rem,7.2vw,6.25rem)] font-black leading-[0.94] tracking-[-0.04em] text-[#0A0A0A] dark:text-[#FAFAFA]"
          >
            <span className="font-mono font-light text-neutral-400 dark:text-neutral-500">
              {"< "}
            </span>
            AI &amp; SOFTWARE ENGINEER
            <span className="font-mono font-light text-neutral-400 dark:text-neutral-500">
              {" />"}
            </span>
          </motion.h1>

          {/* Subhead + Scroll cue */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-10 flex flex-col justify-between gap-6 border-t border-neutral-200 pt-6 sm:flex-row sm:items-end dark:border-neutral-800"
          >
            <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              Production-ready analytics dashboards, LLM-powered web apps, and
              automated data pipelines — engineered with precision.
            </p>
            <a
              href="#about"
              className="group inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#0A0A0A] transition-opacity hover:opacity-70 dark:text-[#FAFAFA]"
            >
              <span>Scroll to Bio</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT / BIO SECTION WITH SCROLL-ANIMATED B&W PORTRAIT */}
      <section
        id="about"
        className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10 md:py-32"
      >
        <div className="mb-10 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          <span>01 // ABOUT</span>
          <span className="h-px flex-1 bg-neutral-200 dark:bg-neutral-800" />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Column (scroll-animated) */}
          <div className="lg:col-span-5">
            <motion.div
              style={{
                scale: portraitScale,
                y: portraitY,
                rotate: portraitRotate,
              }}
              className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 p-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-200 dark:bg-neutral-950">
                <Image
                  src={PORTFOLIO_PROFILE.portraitUrl}
                  alt="High-contrast black and white portrait of Abhayjeet Singh"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 384px"
                  className="object-cover object-top grayscale contrast-125 brightness-95 transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10" />
              </div>

              <div className="mt-2 flex items-center justify-between px-1.5 py-1 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                <span>PORTRAIT // B&amp;W</span>
                <span>DELHI · NOIDA</span>
              </div>
            </motion.div>
          </div>

          {/* Bio Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              {PORTFOLIO_PROFILE.location}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl dark:text-[#FAFAFA]">
              Hi, I&apos;m {PORTFOLIO_PROFILE.fullName}
            </h2>
            <p className="mt-4 font-mono text-sm font-medium text-neutral-700 sm:text-base dark:text-neutral-300">
              {PORTFOLIO_PROFILE.headline}
            </p>
            <p className="mt-6 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              {PORTFOLIO_PROFILE.bio}
            </p>

            {/* Quick Stat Strip */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-neutral-200 py-5 dark:border-neutral-800">
              <div>
                <div className="font-mono text-xl font-bold text-[#0A0A0A] sm:text-2xl dark:text-[#FAFAFA]">
                  84.10%
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  MCA Aggregate
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#0A0A0A] sm:text-2xl dark:text-[#FAFAFA]">
                  1+ Yr
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  Market Research
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-[#0A0A0A] sm:text-2xl dark:text-[#FAFAFA]">
                  100%
                </div>
                <div className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                  Pytest Pass Rate
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PORTFOLIO_PROFILE.resumeUrl}
                download="Abhayjeet_Singh_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-[#FAFAFA] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-transparent px-6 py-3 text-sm font-medium text-[#0A0A0A] transition-colors duration-200 hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
              >
                <span>Get in Touch</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
