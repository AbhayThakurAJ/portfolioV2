"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION_RECORDS,
  JOURNEY_TIMELINE,
} from "@/data/portfolio";

// 5 node coordinates mapped cleanly onto the 1000x240 wavy SVG viewBox
const WAVE_PATH =
  "M 60 120 C 170 30, 220 30, 280 120 C 340 210, 440 210, 500 120 C 560 30, 660 30, 720 120 C 780 210, 880 210, 940 120";

const NODE_COORDS = [
  { x: 60, y: 120, align: "above" as const },
  { x: 280, y: 120, align: "below" as const },
  { x: 500, y: 120, align: "above" as const },
  { x: 720, y: 120, align: "below" as const },
  { x: 940, y: 120, align: "above" as const },
];

export function WavyTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "center 45%"],
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const activeNode = JOURNEY_TIMELINE[activeIndex];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-24 sm:px-10 dark:border-neutral-800/80"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            04 // JOURNEY &amp; CREDENTIALS
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-[#FAFAFA]">
            Experience &amp; Academic Path
          </h2>
        </div>
        <p className="max-w-sm font-mono text-xs text-neutral-500 dark:text-neutral-400">
          Select any milestone node along the timeline to inspect role details.
        </p>
      </div>

      {/* DESKTOP HORIZONTAL WAVY TIMELINE */}
      <div className="hidden md:block">
        <div className="relative rounded-3xl border border-neutral-200 bg-white p-8 dark:border-neutral-800 dark:bg-[#111111]">
          <div className="relative h-64 w-full">
            <svg
              viewBox="0 0 1000 240"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Base subtle guide wave */}
              <path
                d={WAVE_PATH}
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="text-neutral-300 dark:text-neutral-700"
              />
              {/* Scroll-animated foreground wave */}
              <motion.path
                d={WAVE_PATH}
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                style={{ pathLength }}
                className="text-[#0A0A0A] dark:text-[#FAFAFA]"
              />
            </svg>

            {/* Interactive Circular Nodes */}
            {JOURNEY_TIMELINE.map((item, idx) => {
              const coord = NODE_COORDS[idx];
              const isActive = idx === activeIndex;
              const leftPct = `${(coord.x / 1000) * 100}%`;
              const topPct = `${(coord.y / 240) * 100}%`;

              return (
                <div
                  key={item.id}
                  style={{ left: leftPct, top: topPct }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  {/* Label positioned cleanly above or below wave */}
                  <div
                    className={`pointer-events-none absolute left-1/2 w-44 -translate-x-1/2 text-center ${
                      coord.align === "above" ? "bottom-10" : "top-10"
                    }`}
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      {item.period}
                    </div>
                    <div
                      className={`mt-0.5 text-xs font-semibold leading-snug transition-colors ${
                        isActive
                          ? "text-[#0A0A0A] dark:text-[#FAFAFA]"
                          : "text-neutral-600 dark:text-neutral-400"
                      }`}
                    >
                      {item.role}
                    </div>
                    <div className="text-[11px] text-neutral-500">
                      {item.organization}
                    </div>
                  </div>

                  {/* Interactive Circle Button */}
                  <motion.button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    whileHover={{ scale: 1.18 }}
                    whileTap={{ scale: 0.94 }}
                    aria-label={`${item.period} — ${item.role} at ${item.organization}`}
                    aria-pressed={isActive}
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                      isActive
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] shadow-lg dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                        : "border-neutral-400 bg-[#FAFAFA] text-neutral-700 hover:border-[#0A0A0A] dark:border-neutral-600 dark:bg-[#0A0A0A] dark:text-neutral-300 dark:hover:border-[#FAFAFA]"
                    }`}
                  >
                    {item.kind === "experience" ? (
                      <Briefcase className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )}
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Active Milestone Inspector Card */}
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-[#0A0A0A]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-neutral-500">
                <span className="rounded-full border border-neutral-300 px-2.5 py-0.5 text-[#0A0A0A] dark:border-neutral-700 dark:text-[#FAFAFA]">
                  {activeNode.period}
                </span>
                <span>·</span>
                <span>{activeNode.organization}</span>
                {activeNode.location && (
                  <>
                    <span>·</span>
                    <span>{activeNode.location}</span>
                  </>
                )}
              </div>
              <h3 className="mt-2 text-lg font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">
                {activeNode.role}
              </h3>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {activeNode.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-neutral-400">
              <span>0{activeIndex + 1}</span>
              <span>/</span>
              <span>0{JOURNEY_TIMELINE.length}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* MOBILE VERTICAL TIMELINE */}
      <div className="relative space-y-6 pl-7 md:hidden">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-3 w-px bg-neutral-300 dark:bg-neutral-700"
        />
        {JOURNEY_TIMELINE.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="relative rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111111]"
          >
            <span className="absolute top-6 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0A0A0A] bg-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#0A0A0A]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
            </span>

            <div className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              {item.period}
              {item.location ? ` · ${item.location}` : ""}
            </div>
            <h3 className="mt-1 text-base font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">
              {item.role}
            </h3>
            <p className="font-mono text-xs text-neutral-600 dark:text-neutral-400">
              {item.organization}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* ACADEMIC FOUNDATIONS STRIP */}
      <div className="mt-12">
        <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Academic Records</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDUCATION_RECORDS.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-[#111111]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {edu.score}
                </span>
                {edu.period && (
                  <span className="font-mono text-[10px] text-neutral-500">
                    {edu.period}
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-sm font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                {edu.degree}
              </h3>
              <p className="mt-1 font-mono text-[11px] text-neutral-500">
                {edu.institution}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CERTIFICATIONS STRIP */}
      <div className="mt-12">
        <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          <Award className="h-3.5 w-3.5" />
          <span>Verified Certifications</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 transition-colors hover:border-[#0A0A0A] dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-[#FAFAFA]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  {cert.code}
                </span>
                <ShieldCheck className="h-4 w-4 text-neutral-400 transition-colors group-hover:text-[#0A0A0A] dark:group-hover:text-[#FAFAFA]" />
              </div>
              <h3 className="mt-3 text-sm font-semibold leading-snug text-[#0A0A0A] dark:text-[#FAFAFA]">
                {cert.title}
              </h3>
              <p className="mt-2 font-mono text-[11px] text-neutral-500">
                {cert.issuer}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
