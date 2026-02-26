"use client";

import { use, useState, useEffect } from "react";
import Link from "next/link";
import { FileCode, Eye, Search, Zap, Lightbulb } from "lucide-react";
import { getModule } from "@/app/data/modules";
import { useProgress } from "@/app/hooks/useProgress";
import LessonCard from "@/app/components/modules/LessonCard";

const iconMap = {
  "file-code": FileCode,
  eye: Eye,
  search: Search,
  zap: Zap,
  lightbulb: Lightbulb,
};

const moduleDataMap = {
  "semantic-html": () => import("@/app/data/semantic-html").then((m) => m.lessons),
  accessibility: () => import("@/app/data/accessibility").then((m) => m.lessons),
  seo: () => import("@/app/data/seo").then((m) => m.lessons),
  performance: () => import("@/app/data/performance").then((m) => m.lessons),
  "ux-principles": () => import("@/app/data/ux-principles").then((m) => m.lessons),
};

export default function ModulePage({ params }) {
  const { moduleSlug } = use(params);
  const module = getModule(moduleSlug);
  const { isComplete, getModuleProgress } = useProgress();
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    if (moduleDataMap[moduleSlug]) {
      moduleDataMap[moduleSlug]().then(setLessons);
    }
  }, [moduleSlug]);

  if (!module) {
    return (
      <div className="px-6 md:px-10 py-24 text-center">
        <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Module not found</h1>
        <Link href="/" className="text-sm underline" style={{ color: "var(--text-tertiary)" }}>Back to modules</Link>
      </div>
    );
  }

  const progress = getModuleProgress(moduleSlug, lessons.length);

  return (
    <div className="max-w-lesson mx-auto px-4 md:px-10 py-12" data-module={moduleSlug}>
      {/* Breadcrumb */}
      <div className="mb-8 animate-fade-in">
        <Link href="/" className="text-xs no-underline hover:underline" style={{ color: "var(--text-tertiary)" }}>
          &larr; All Modules
        </Link>
      </div>

      {/* Header */}
      <div className="mb-10 animate-fade-in-delay-1">
        {(() => {
          const Icon = iconMap[module.icon];
          return Icon ? (
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{ backgroundColor: `color-mix(in srgb, ${module.accent} 15%, transparent)` }}
            >
              <Icon className="w-5 h-5" style={{ color: module.accent }} strokeWidth={1.5} />
            </div>
          ) : null;
        })()}
        <h1
          className="text-2xl md:text-3xl font-bold mb-3"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--text-primary)" }}
        >
          {module.title}
        </h1>
        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
          {module.description}
        </p>

        {/* Progress */}
        <div className="flex items-center gap-4">
          <div className="flex-1 h-0.5 rounded-full overflow-hidden" style={{ background: "var(--surface-tertiary)" }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ backgroundColor: module.accent, width: `${progress.percentage}%` }}
            />
          </div>
          <span className="text-xs font-medium" style={{ color: "var(--text-tertiary)" }}>
            {progress.completed}/{progress.total}
          </span>
        </div>
      </div>

      {/* Lessons List */}
      <div className="space-y-2">
        {lessons.map((lesson, i) => (
          <LessonCard
            key={lesson.slug}
            lesson={lesson}
            moduleSlug={moduleSlug}
            isComplete={isComplete(moduleSlug, lesson.slug)}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
