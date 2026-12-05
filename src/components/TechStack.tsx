"use client";

import React from "react";
import { motion } from "framer-motion";
import { STACK_CATEGORIES } from "@/data/portfolio";

export function TechStack() {
  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-24 sm:px-10 dark:border-neutral-800/80"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            02 // TECH STACK
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-4xl dark:text-[#FAFAFA]">
            Engineering &amp; Analytics Toolkit
          </h2>
        </div>
        <p className="max-w-sm font-mono text-xs text-neutral-500 dark:text-neutral-400">
          Hover any skill badge to inspect — full-stack, data modeling, and LLM
          engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {STACK_CATEGORIES.map((category, columnIdx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: columnIdx * 0.08 }}
            className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-[#111111]"
          >
            <div className="mb-5 flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
              <h3 className="text-lg font-semibold tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA]">
                {category.title}
              </h3>
              <span className="font-mono text-[11px] text-neutral-400">
                {category.indexLabel}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {category.skills.map((skill) => (
                <motion.span
                  key={skill}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 420, damping: 22 }}
                  className="cursor-default select-none rounded-full border border-neutral-300 bg-[#FAFAFA] px-3.5 py-1.5 font-mono text-xs font-medium text-[#0A0A0A] transition-colors duration-200 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:hover:border-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
