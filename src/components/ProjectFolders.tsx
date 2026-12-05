"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderOpen,
  Github,
  Layers,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  isConfiguredUrl,
  type ProjectItem,
} from "@/data/portfolio";

function FolderCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="folder-perspective"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        aria-label={`Open ${project.title} project details`}
        className="group relative block h-[310px] w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:focus-visible:ring-[#FAFAFA] rounded-2xl"
      >
        {/* Folder Top Tab + Back Plate */}
        <div className="relative h-full w-full">
          {/* Folder Tab */}
          <div className="absolute top-0 left-0 h-8 w-36 rounded-t-xl border border-b-0 border-neutral-800 bg-[#141414] px-3.5 pt-2 dark:border-neutral-700 dark:bg-[#161616]">
            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-neutral-400">
              {project.code}
            </span>
          </div>

          {/* Back Folder Shell */}
          <div className="absolute inset-x-0 top-6 bottom-0 rounded-2xl rounded-tl-none border border-neutral-800 bg-[#101010] shadow-xl dark:border-neutral-700 dark:bg-[#121212]" />

          {/* Fan-out Preview Sheets Inside Folder */}
          <div className="pointer-events-none absolute inset-x-4 top-8 bottom-8">
            {/* Sheet 3 (Back left) */}
            <motion.div
              animate={{
                y: hovered ? -46 : -6,
                x: hovered ? -8 : 0,
                rotate: hovered ? -5 : -1.5,
                opacity: hovered ? 1 : 0.75,
              }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              className="absolute inset-x-2 top-2 h-36 rounded-xl border border-neutral-300 bg-neutral-100 p-3 shadow-md dark:border-neutral-700 dark:bg-neutral-800"
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                <span>STACK</span>
                <span>{project.stack.length} TECHS</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {project.stack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[9px] text-neutral-800 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Sheet 2 (Middle right) */}
            <motion.div
              animate={{
                y: hovered ? -34 : -3,
                x: hovered ? 8 : 0,
                rotate: hovered ? 4 : 1.5,
                opacity: hovered ? 1 : 0.85,
              }}
              transition={{ type: "spring", stiffness: 290, damping: 22 }}
              className="absolute inset-x-1 top-3 h-36 rounded-xl border border-neutral-300 bg-white p-3 shadow-md dark:border-neutral-600 dark:bg-neutral-900"
            >
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                <span>METRICS</span>
                <span>VERIFIED</span>
              </div>
              <div className="mt-2 space-y-1">
                {project.metrics.slice(0, 2).map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center justify-between border-b border-neutral-200/70 pb-1 font-mono text-[10px] text-neutral-800 dark:border-neutral-800 dark:text-neutral-200"
                  >
                    <span className="text-neutral-500">{m.label}</span>
                    <span className="font-semibold">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Sheet 1 (Front Center) */}
            <motion.div
              animate={{
                y: hovered ? -22 : 0,
                scale: hovered ? 1.02 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="absolute inset-x-0 top-5 h-36 rounded-xl border border-neutral-200 bg-[#FAFAFA] p-3.5 shadow-lg dark:border-neutral-700 dark:bg-[#191919]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                  BRIEF.MD
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
              </div>
              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.highlights[0]}
              </p>
            </motion.div>
          </div>

          {/* Front 3D Hinged Folder Flap */}
          <motion.div
            animate={{
              rotateX: hovered ? -26 : 0,
            }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ transformOrigin: "bottom center" }}
            className="folder-preserve-3d absolute inset-x-0 top-[104px] bottom-0 flex flex-col justify-between rounded-2xl border border-neutral-700/90 bg-gradient-to-b from-[#171717] to-[#0A0A0A] p-6 text-[#FAFAFA] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                {project.subtitle && (
                  <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    {project.subtitle}
                  </p>
                )}
                <h3 className="mt-1 text-xl font-bold tracking-tight text-[#FAFAFA]">
                  {project.title}
                </h3>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-neutral-300 transition-colors group-hover:border-[#FAFAFA] group-hover:bg-[#FAFAFA] group-hover:text-[#0A0A0A]">
                <FolderOpen className="h-4 w-4" />
              </span>
            </div>

            <p className="line-clamp-2 text-xs leading-relaxed text-neutral-400">
              {project.summary}
            </p>

            <div className="flex items-center justify-between border-t border-neutral-800 pt-3">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-neutral-800 bg-neutral-900 px-2 py-0.5 font-mono text-[10px] text-neutral-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 group-hover:text-[#FAFAFA]">
                Inspect ↗
              </span>
            </div>
          </motion.div>
        </div>
      </button>
    </motion.div>
  );
}

export function ProjectFolders() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-24 sm:px-10 dark:border-neutral-800/80"
    >
      <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            03 // FEATURED WORK
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-[#FAFAFA]">
            Selected Project Archives
          </h2>
        </div>
        <p className="max-w-sm font-mono text-xs text-neutral-500 dark:text-neutral-400">
          Hover a folder to preview its contents. Click to inspect full
          architecture, metrics, and links.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project, idx) => (
          <FolderCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-[#FAFAFA] p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-[#0A0A0A]"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-neutral-800">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{selected.code}</span>
                    {selected.subtitle && (
                      <>
                        <span>·</span>
                        <span>{selected.subtitle}</span>
                      </>
                    )}
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl dark:text-[#FAFAFA]"
                  >
                    {selected.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-300 bg-white text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:bg-neutral-900 dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Summary */}
              <p className="mt-5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {selected.summary}
              </p>

              {/* Metrics Grid */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {selected.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-neutral-200 bg-white p-3.5 dark:border-neutral-800 dark:bg-[#111111]"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Engineering Highlights */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selected.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A] dark:text-[#FAFAFA]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Badges */}
              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-500">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-neutral-300 bg-white px-3 py-1 font-mono text-xs text-[#0A0A0A] dark:border-neutral-700 dark:bg-neutral-900 dark:text-[#FAFAFA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-6 dark:border-neutral-800">
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FAFAFA] transition-opacity hover:opacity-85 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {isConfiguredUrl(selected.githubUrl) ? (
                  <a
                    href={selected.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </a>
                ) : (
                  <span
                    title="Update githubUrl in src/data/portfolio.ts with your repository URL"
                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-neutral-300 px-5 py-2.5 font-mono text-xs text-neutral-500 dark:border-neutral-700 dark:text-neutral-400"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub: {selected.githubUrl}</span>
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
