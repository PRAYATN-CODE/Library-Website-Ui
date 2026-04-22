"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-lg" style={{ background: "var(--bg-elevated)" }} />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      aria-pressed={isDark}
      className="relative w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden transition-colors hover:bg-[var(--bg-elevated)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ y: -16, opacity: 0, rotate: -30 }}
          animate={{ y: 0,   opacity: 1, rotate: 0   }}
          exit={{    y:  16, opacity: 0, rotate:  30  }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
          className="flex items-center justify-center"
          style={{ color: "var(--text-secondary)" }}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
