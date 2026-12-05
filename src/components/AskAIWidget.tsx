"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles, User, X } from "lucide-react";
import { STARTER_PROMPTS } from "@/data/portfolio";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  notice?: string;
}

const MAX_CHARS = 300;

export function AskAIWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! Ask me anything about Abhayjeet Singh's projects, work experience, tech stack, certifications, or how to reach him.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim().slice(0, MAX_CHARS);
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = (await res.json()) as { reply?: string; notice?: string };
      const replyText =
        data.reply?.trim() ||
        "You can reach Abhayjeet directly at abhayjeet1903@gmail.com for more details.";

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: replyText,
          notice: data.notice,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          text: "I couldn't connect right now, but you can explore Abhayjeet's projects above or email abhayjeet1903@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            role="dialog"
            aria-label="Ask AI portfolio assistant"
            className="mb-3 flex h-[480px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-neutral-300 bg-[#FAFAFA] shadow-2xl dark:border-neutral-800 dark:bg-[#0A0A0A]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3.5 dark:border-neutral-800 dark:bg-[#111111]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]">
                  <Bot className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#0A0A0A] dark:text-[#FAFAFA]">
                    Portfolio Assistant
                  </div>
                  <div className="font-mono text-[10px] text-neutral-500">
                    ABHAYJEET.AI // VERIFIED FACTS
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Ask AI drawer"
                className="flex h-7 w-7 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-[#0A0A0A] dark:hover:bg-neutral-800 dark:hover:text-[#FAFAFA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 text-xs"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2 ${
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      msg.role === "user"
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                        : "border-neutral-300 bg-white text-[#0A0A0A] dark:border-neutral-700 dark:bg-neutral-900 dark:text-[#FAFAFA]"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <User className="h-3 w-3" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                  </span>

                  <div className="max-w-[82%]">
                    <div
                      className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                        msg.role === "user"
                          ? "bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                          : "border border-neutral-200 bg-white text-neutral-800 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200"
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.notice && (
                      <p className="mt-1.5 px-1 font-mono text-[10px] leading-snug text-neutral-500 dark:text-neutral-400">
                        {msg.notice}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 text-neutral-500">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-900">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                  </span>
                  <span className="font-mono text-[11px]">Thinking...</span>
                </div>
              )}

              {/* Starter Chips shown cleanly before first user query */}
              {messages.length === 1 && !loading && (
                <div className="pt-2">
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
                    Suggested Questions
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {STARTER_PROMPTS.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => void sendPrompt(chip)}
                        className="rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-left text-[11px] font-medium text-neutral-700 transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-[#111111]"
            >
              <div className="flex items-center gap-2 rounded-full border border-neutral-300 bg-[#FAFAFA] px-3 py-1.5 focus-within:border-[#0A0A0A] dark:border-neutral-700 dark:bg-[#0A0A0A] dark:focus-within:border-[#FAFAFA]">
                <input
                  type="text"
                  maxLength={MAX_CHARS}
                  value={input}
                  onChange={(e) => setInput(e.target.value.slice(0, MAX_CHARS))}
                  placeholder="Ask about projects, skills..."
                  aria-label="Ask a question about Abhayjeet Singh"
                  className="flex-1 bg-transparent text-xs text-[#0A0A0A] placeholder:text-neutral-400 focus:outline-none dark:text-[#FAFAFA]"
                />
                <span className="font-mono text-[10px] text-neutral-400">
                  {input.length}/{MAX_CHARS}
                </span>
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send question"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-[#FAFAFA] transition-opacity hover:opacity-85 disabled:opacity-40 dark:bg-[#FAFAFA] dark:text-[#0A0A0A]"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet Monochrome Collapsed Pill Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label="Toggle Ask AI chat drawer"
        className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-[#FAFAFA]/90 px-4 py-2.5 font-mono text-xs font-medium text-[#0A0A0A] shadow-lg backdrop-blur-md transition-colors hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:border-neutral-700 dark:bg-[#111111]/90 dark:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A]"
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Ask AI</span>
      </motion.button>
    </div>
  );
}
