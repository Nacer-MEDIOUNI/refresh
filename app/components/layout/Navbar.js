"use client";

import Link from "next/link";
import { useTheme } from "@/app/contexts/ThemeContext";

import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-nav border-b"
      style={{ backdropFilter: "blur(24px)", backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)", borderColor: "var(--border-primary)" }}
    >
      <div className="max-w-site mx-auto h-full px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <span
            className="text-lg font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            refresh
          </span>
          <span
            className="text-[10px] px-1.5 py-0.5 rounded-full border"
            style={{ borderColor: "var(--border-primary)", color: "var(--text-tertiary)" }}
          >
            beta
          </span>
        </Link>

        <button
          onClick={toggleTheme}
          className="p-2 cursor-pointer rounded-full transition-all duration-300 bg-transparent border border-[var(--border-primary)]"
          style={{ color: "var(--text-secondary)" }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </nav>
  );
}
