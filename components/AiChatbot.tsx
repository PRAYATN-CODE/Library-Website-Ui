"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  BookOpen,
  Bot,
  User,
  Loader2,
} from "lucide-react";

/* ─── Types ──────────────────────────────────────────────────── */
interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
}

/* ─── Mock AI Brain ──────────────────────────────────────────── */
const BOOK_DB: Record<string, { title: string; author: string; shelf: string; available: boolean }[]> = {
  python: [
    { title: "Python Crash Course", author: "Eric Matthes", shelf: "CS-101-A", available: true },
    { title: "Fluent Python", author: "Luciano Ramalho", shelf: "CS-102-B", available: false },
    { title: "Automate the Boring Stuff", author: "Al Sweigart", shelf: "CS-101-C", available: true },
  ],
  machine: [
    { title: "Hands-On Machine Learning", author: "Aurélien Géron", shelf: "AI-201-A", available: true },
    { title: "Pattern Recognition & ML", author: "C.M. Bishop", shelf: "AI-202-D", available: true },
  ],
  learning: [
    { title: "Hands-On Machine Learning", author: "Aurélien Géron", shelf: "AI-201-A", available: true },
    { title: "Deep Learning", author: "Goodfellow, Bengio, Courville", shelf: "AI-203-A", available: false },
  ],
  data: [
    { title: "Python for Data Analysis", author: "Wes McKinney", shelf: "DS-101-B", available: true },
    { title: "The Data Warehouse Toolkit", author: "Kimball & Ross", shelf: "DS-201-A", available: true },
  ],
  ai: [
    { title: "Artificial Intelligence: A Modern Approach", author: "Russell & Norvig", shelf: "AI-101-A", available: true },
    { title: "Deep Learning", author: "Goodfellow, Bengio, Courville", shelf: "AI-203-A", available: false },
  ],
  database: [
    { title: "Database System Concepts", author: "Silberschatz et al.", shelf: "DB-101-A", available: true },
    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", shelf: "DB-201-C", available: true },
  ],
  algorithms: [
    { title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", shelf: "CS-201-A", available: false },
    { title: "Algorithm Design", author: "Kleinberg & Tardos", shelf: "CS-202-B", available: true },
  ],
  network: [
    { title: "Computer Networks", author: "Andrew Tanenbaum", shelf: "NET-101-A", available: true },
    { title: "TCP/IP Illustrated", author: "W. Richard Stevens", shelf: "NET-102-C", available: true },
  ],
};

const GREETINGS = ["hi", "hello", "hey", "hiya", "howdy", "good morning", "good evening"];
const HELP_QUERIES = ["help", "what can you do", "commands", "assist"];

function getMockReply(input: string): string {
  const q = input.toLowerCase().trim();

  if (GREETINGS.some((g) => q.startsWith(g))) {
    return "Hello! 👋 I'm **LibraBot**, UniLib's AI assistant. I can help you find books, check shelf locations, and more. Try asking me:\n\n• *\"Find Python books\"*\n• *\"Machine learning resources\"*\n• *\"Where is the algorithms section?\"*";
  }

  if (HELP_QUERIES.some((h) => q.includes(h))) {
    return "I can help you with:\n\n📚 **Book search** — Ask for any topic, author, or title\n📍 **Shelf locations** — I'll tell you exactly where to find a book\n✅ **Availability** — See if a book is on the shelf right now\n🔖 **Reservations** — Guide you to reserve checked-out books";
  }

  // Find matching topic
  const matchedKey = Object.keys(BOOK_DB).find((key) => q.includes(key));

  if (matchedKey) {
    const books = BOOK_DB[matchedKey];
    const lines = books.map(
      (b) =>
        `📖 **${b.title}** by *${b.author}*\n   📍 Shelf: \`${b.shelf}\`  ${b.available ? "🟢 Available" : "🔴 Checked Out"}`
    );
    return `Here are some **${matchedKey.charAt(0).toUpperCase() + matchedKey.slice(1)}** resources in our catalog:\n\n${lines.join("\n\n")}\n\n💡 *Tip: Click any book in the catalog to reserve it!*`;
  }

  // Fallback
  return `I searched our catalog for **"${input}"** but couldn't find an exact match. Try rephrasing — for example, use subject keywords like *"machine learning"*, *"algorithms"*, or *"database"*.\n\nYou can also browse the full catalog using the search bar above! 🔍`;
}

/* ─── Render markdown-lite (bold, italic, code, newlines) ─────── */
function renderText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`|\n)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*"))
      return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`"))
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded text-xs font-mono"
          style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)", color: "var(--accent)" }}
        >
          {part.slice(1, -1)}
        </code>
      );
    if (part === "\n") return <br key={i} />;
    return part;
  });
}

/* ─── Suggestion chips ───────────────────────────────────────── */
const SUGGESTIONS = ["Find Python books", "Machine learning resources", "Database books", "AI references"];

/* ─── Component ──────────────────────────────────────────────── */
export function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hi! I'm **LibraBot** 🤖 — your AI library assistant. Ask me to find books by topic, author, or subject. I'll point you to the right shelf!\n\n*Try: \"Find Python books\" or \"Machine learning resources\"*",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Auto-scroll */
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  /* Focus input when opened */
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  function sendMessage(text?: string) {
    const userText = (text ?? input).trim();
    if (!userText || isTyping) return;
    setInput("");

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: userText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate AI latency (600-1200ms)
    const delay = 600 + Math.random() * 600;
    setTimeout(() => {
      const reply = getMockReply(userText);
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "assistant", text: reply, timestamp: new Date() },
      ]);
      setIsTyping(false);
    }, delay);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl overflow-hidden flex flex-col"
            style={{
              height: "min(520px, calc(100dvh - 10rem))",
              background: "var(--glass-bg)",
              backdropFilter: "blur(24px) saturate(1.6)",
              WebkitBackdropFilter: "blur(24px) saturate(1.6)",
              border: "1px solid var(--glass-border)",
              boxShadow:
                "0 8px 40px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
            role="dialog"
            aria-label="LibraBot AI Assistant"
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 px-4 py-3 shrink-0"
              style={{
                borderBottom: "1px solid var(--border)",
                background: "color-mix(in srgb, var(--accent) 6%, transparent)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "color-mix(in srgb, var(--accent) 18%, transparent)" }}
              >
                <Sparkles size={17} style={{ color: "var(--accent)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm leading-none mb-0.5" style={{ color: "var(--text-primary)" }}>
                  LibraBot
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  AI Library Assistant
                </p>
              </div>
              {/* Status dot */}
              <div className="flex items-center gap-1.5 mr-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden />
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>Online</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                aria-label="Close chat"
              >
                <X size={15} style={{ color: "var(--text-secondary)" }} />
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3"
              style={{ scrollbarWidth: "thin" }}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div
                      className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                      aria-hidden
                    >
                      <Bot size={13} style={{ color: "var(--accent)" }} />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === "user" ? "rounded-br-sm" : "rounded-bl-sm"
                    }`}
                    style={
                      msg.role === "user"
                        ? {
                            background: "var(--accent)",
                            color: "#fff",
                          }
                        : {
                            background: "color-mix(in srgb, var(--bg-elevated) 80%, transparent)",
                            border: "1px solid var(--border)",
                            color: "var(--text-primary)",
                          }
                    }
                  >
                    {renderText(msg.text)}
                  </div>

                  {msg.role === "user" && (
                    <div
                      className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)" }}
                      aria-hidden
                    >
                      <User size={13} style={{ color: "var(--text-secondary)" }} />
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="flex gap-2.5 items-center"
                  >
                    <div
                      className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center"
                      style={{ background: "color-mix(in srgb, var(--accent) 15%, transparent)" }}
                    >
                      <Bot size={13} style={{ color: "var(--accent)" }} />
                    </div>
                    <div
                      className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm flex items-center gap-1.5"
                      style={{
                        background: "color-mix(in srgb, var(--bg-elevated) 80%, transparent)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <Loader2 size={13} className="animate-spin" style={{ color: "var(--text-muted)" }} />
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>Searching catalog…</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={bottomRef} />
            </div>

            {/* Suggestion chips (shown only on first load / no user messages) */}
            <AnimatePresence>
              {messages.filter((m) => m.role === "user").length === 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-2 flex flex-wrap gap-1.5 shrink-0"
                >
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-xs px-2.5 py-1 rounded-full border transition-all hover:scale-105 active:scale-95"
                      style={{
                        borderColor: "color-mix(in srgb, var(--accent) 40%, transparent)",
                        color: "var(--accent)",
                        background: "color-mix(in srgb, var(--accent) 8%, transparent)",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <div
              className="px-3 py-3 shrink-0 flex gap-2 items-center"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about a book or topic…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
                style={{ color: "var(--text-primary)" }}
                aria-label="Chat input"
                disabled={isTyping}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isTyping}
                className="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                style={{ background: "var(--accent)" }}
                aria-label="Send message"
              >
                <Send size={13} color="#fff" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB Button ── */}
      <motion.button
        onClick={() => setIsOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-5 right-4 sm:right-6 z-50 w-14 h-14 rounded-2xl flex items-center justify-center shadow-gold"
        style={{
          background: isOpen
            ? "var(--bg-elevated)"
            : "var(--accent)",
          border: "1px solid color-mix(in srgb, var(--accent) 40%, transparent)",
        }}
        aria-label={isOpen ? "Close LibraBot" : "Open LibraBot AI assistant"}
        aria-expanded={isOpen}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X size={20} style={{ color: isOpen ? "var(--text-primary)" : "#fff" }} />
            </motion.span>
          ) : (
            <motion.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="relative"
            >
              <MessageSquare size={22} color="#fff" />
              {/* Pulse ring */}
              <span
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2"
                style={{ borderColor: "var(--accent)" }}
                aria-hidden
              />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}