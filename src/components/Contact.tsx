"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Phone,
  Send,
} from "lucide-react";
import { isConfiguredUrl, PORTFOLIO_PROFILE } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/clipboard";

interface ToastState {
  type: "success" | "error";
  message: string;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PORTFOLIO_PROFILE.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } else {
      setToast({
        type: "error",
        message: `Please copy manually: ${PORTFOLIO_PROFILE.email}`,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setToast({
        type: "error",
        message: "Please fill out your name, email, and message.",
      });
      return;
    }

    setSubmitting(true);
    setToast(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          companyWebsite,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        clientRelay?: boolean;
        web3AccessKey?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setToast({
          type: "error",
          message: data.message || "Unable to send message right now.",
        });
        return;
      }

      if (data.clientRelay && data.web3AccessKey) {
        try {
          const formData = new FormData();
          formData.append("access_key", data.web3AccessKey);
          formData.append("subject", `Portfolio inquiry from ${name.trim()}`);
          formData.append("from_name", name.trim());
          formData.append("name", name.trim());
          formData.append("email", email.trim());
          formData.append("message", message.trim());

          const web3Res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
          });
          const web3Data = (await web3Res.json()) as {
            success?: boolean;
            message?: string;
          };

          if (web3Res.ok && web3Data.success) {
            setToast({
              type: "success",
              message: "Message sent! Abhayjeet will get back to you soon.",
            });
            setName("");
            setEmail("");
            setMessage("");
            return;
          }
        } catch {
          // Fall through cleanly below
        }

        setToast({
          type: "success",
          message: `Message logged! For direct replies, email ${PORTFOLIO_PROFILE.email}.`,
        });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      setToast({
        type: "success",
        message:
          data.message || "Message received! Abhayjeet will reply shortly.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setToast({
        type: "error",
        message: `Network error — feel free to email ${PORTFOLIO_PROFILE.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-neutral-200 px-6 py-24 sm:px-10 dark:border-neutral-800/80"
    >
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          05 // CONTACT
        </span>
      </div>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl dark:text-[#FAFAFA]">
              Let&apos;s build something together
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              Open to Software Engineering, AI/ML, and Data Analytics roles or
              collaborations in New Delhi / Noida and remote teams.
            </p>

            {/* One-Click Copy Email & Direct Phone */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-neutral-300 bg-white px-5 py-4 text-left transition-colors hover:border-[#0A0A0A] sm:w-auto dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-[#FAFAFA]"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                    Direct Email
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {PORTFOLIO_PROFILE.email}
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] font-medium text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </span>
              </button>

              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`}
                className="inline-flex w-full items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-5 py-3.5 transition-colors hover:border-[#0A0A0A] sm:w-fit dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-[#FAFAFA]"
              >
                <Phone className="h-4 w-4 text-neutral-500" />
                <span className="font-mono text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {PORTFOLIO_PROFILE.phone}
                </span>
              </a>
            </div>
          </div>

          {/* Socials & Resume Row */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            {isConfiguredUrl(PORTFOLIO_PROFILE.githubUrl) ? (
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                title="Configure githubUrl in src/data/portfolio.ts"
                className="inline-flex items-center gap-2 rounded-full border border-dashed border-neutral-300 bg-white px-4 py-2.5 font-mono text-xs text-neutral-500 dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-400"
              >
                <Github className="h-4 w-4" />
                <span>GitHub ({PORTFOLIO_PROFILE.githubUrl})</span>
              </span>
            )}

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download="Abhayjeet_Singh_Resume.pdf"
              aria-label="Download Resume PDF"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
            >
              <Download className="h-4 w-4" />
              <span>Resume PDF</span>
            </a>

            <a
              href={PORTFOLIO_PROFILE.traineeResumeUrl}
              download="Abhayjeet_Singh_Technical_Trainee_Resume.pdf"
              aria-label="Download Technical Trainee Resume PDF"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
            >
              <Download className="h-4 w-4" />
              <span>Trainee CV</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Minimalist Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-[#111111]"
          >
            {/* Hidden honeypot field for spam protection */}
            <input
              type="text"
              name="companyWebsite"
              tabIndex={-1}
              autoComplete="off"
              value={companyWebsite}
              onChange={(e) => setCompanyWebsite(e.target.value)}
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-widest text-neutral-500"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#0A0A0A] focus:outline-none dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:focus:border-[#FAFAFA]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-widest text-neutral-500"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#0A0A0A] focus:outline-none dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:focus:border-[#FAFAFA]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-widest text-neutral-500"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your role, project, or collaboration idea..."
                className="mt-2 w-full resize-none rounded-xl border border-neutral-300 bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-neutral-400 focus:border-[#0A0A0A] focus:outline-none dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#FAFAFA] dark:focus:border-[#FAFAFA]"
              />
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-[#FAFAFA] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <AnimatePresence>
                {toast && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    role="status"
                    className={`rounded-full border px-4 py-2 font-mono text-xs ${
                      toast.type === "success"
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                        : "border-neutral-400 bg-neutral-100 text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                    }`}
                  >
                    {toast.message}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
