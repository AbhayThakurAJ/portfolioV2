"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex flex-col items-center px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 26 }}
        aria-label="Primary Navigation"
        className="pointer-events-auto flex w-full max-w-2xl items-center justify-between rounded-full border border-neutral-200/80 bg-[#FAFAFA]/80 px-4 py-2 shadow-sm backdrop-blur-md transition-colors dark:border-neutral-800/90 dark:bg-[#0A0A0A]/80"
      >
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold tracking-tight text-[#0A0A0A] transition-opacity hover:opacity-75 dark:text-[#FAFAFA]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#0A0A0A] dark:bg-[#FAFAFA]" />
          <span>{PORTFOLIO_PROFILE.shortName}</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:bg-neutral-200/70 hover:text-[#0A0A0A] dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-[#FAFAFA]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark theme"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-neutral-900 dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )
            ) : (
              <span className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0A0A0A] transition-colors hover:bg-neutral-100 md:hidden dark:border-neutral-800 dark:bg-neutral-900 dark:text-[#FAFAFA] dark:hover:bg-neutral-800"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto w-full max-w-2xl rounded-2xl border border-neutral-200 bg-[#FAFAFA]/95 p-3 shadow-lg backdrop-blur-md md:hidden dark:border-neutral-800 dark:bg-[#0A0A0A]/95"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200/60 hover:text-[#0A0A0A] dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-[#FAFAFA]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest opacity-50">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
