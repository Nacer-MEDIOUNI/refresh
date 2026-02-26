"use client";

import Link from "next/link";
import { FileCode, Eye, Search, Zap, Lightbulb } from "lucide-react";

const iconMap = {
  "file-code": FileCode,
  eye: Eye,
  search: Search,
  zap: Zap,
  lightbulb: Lightbulb,
};

export default function ModuleCard({ module, progress }) {
  const { slug, title, description, icon, accent, lessonCount } = module;
  const { completed = 0, percentage = 0 } = progress;
  const Icon = iconMap[icon];

  return (
    <div className="animate-card-in">
      <Link
        href={`/${slug}`}
        className="block group rounded-xl border p-6 transition-all duration-300 no-underline hover:bg-[var(--surface-secondary)]"
        style={{ borderColor: "var(--border-secondary)", backgroundColor: "var(--surface-primary)" }}
        data-module={slug}
      >
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `color-mix(in srgb, ${accent} 15%, transparent)` }}
          >
            {Icon && <Icon className="w-[18px] h-[18px]" style={{ color: accent }} strokeWidth={1.5} />}
          </div>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full border"
            style={{ borderColor: "var(--border-primary)", color: "var(--text-tertiary)" }}
          >
            {lessonCount} lessons
          </span>
        </div>

        <h3
          className="text-base font-bold mb-2 group-hover:translate-x-0.5 transition-transform"
          style={{ color: "var(--text-primary)", fontFamily: "var(--font-playfair)" }}
        >
          {title}
        </h3>

        <p className="text-sm mb-6 leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
          {description}
        </p>

        <div className="space-y-2">
          <div className="flex justify-between text-[10px]" style={{ color: "var(--text-tertiary)" }}>
            <span>{completed}/{lessonCount} completed</span>
            <span>{percentage}%</span>
          </div>
          <div className="h-0.5 rounded-full overflow-hidden" style={{ background: "var(--surface-tertiary)" }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ backgroundColor: accent, width: `${percentage}%` }}
            />
          </div>
        </div>
      </Link>
    </div>
  );
}
