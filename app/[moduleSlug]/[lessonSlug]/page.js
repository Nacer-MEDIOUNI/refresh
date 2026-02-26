"use client";

import { use, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getModule } from "@/app/data/modules";
import { useProgress } from "@/app/hooks/useProgress";
import LessonContent from "@/app/components/content/LessonContent";
import QuizSection from "@/app/components/quiz/QuizSection";

const moduleDataMap = {
  "semantic-html": () => import("@/app/data/semantic-html").then((m) => m.lessons),
  accessibility: () => import("@/app/data/accessibility").then((m) => m.lessons),
  seo: () => import("@/app/data/seo").then((m) => m.lessons),
  performance: () => import("@/app/data/performance").then((m) => m.lessons),
  "ux-principles": () => import("@/app/data/ux-principles").then((m) => m.lessons),
};

export default function LessonPage({ params }) {
  const { moduleSlug, lessonSlug } = use(params);
  const module = getModule(moduleSlug);
  const { markComplete, saveQuizScore, isComplete } = useProgress();
  const [lessons, setLessons] = useState([]);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (moduleDataMap[moduleSlug]) {
      moduleDataMap[moduleSlug]().then(setLessons);
    }
  }, [moduleSlug]);

  useEffect(() => {
    setCompleted(isComplete(moduleSlug, lessonSlug));
  }, [isComplete, moduleSlug, lessonSlug]);

  const currentIndex = lessons.findIndex((l) => l.slug === lessonSlug);
  const lesson = lessons[currentIndex];
  const prevLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  const handleQuizComplete = useCallback(
    (score) => {
      saveQuizScore(moduleSlug, lessonSlug, score);
    },
    [saveQuizScore, moduleSlug, lessonSlug]
  );

  const handleMarkComplete = () => {
    markComplete(moduleSlug, lessonSlug);
    setCompleted(true);
  };

  if (!module || !lesson) {
    return (
      <div className="max-w-lesson mx-auto px-4 md:px-10 py-24 text-center">
        <h1 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
          {!module ? "Module not found" : "Loading..."}
        </h1>
        <Link href="/" className="text-sm underline" style={{ color: "var(--text-tertiary)" }}>
          Back to modules
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lesson mx-auto px-4 md:px-10 py-12" data-module={moduleSlug}>
      {/* Breadcrumb */}
      <nav
        className="flex items-center gap-2 text-xs mb-10 animate-fade-in"
        style={{ color: "var(--text-tertiary)" }}
      >
        <Link href="/" className="no-underline hover:underline" style={{ color: "var(--text-tertiary)" }}>
          Modules
        </Link>
        <span>/</span>
        <Link href={`/${moduleSlug}`} className="no-underline hover:underline" style={{ color: "var(--text-tertiary)" }}>
          {module.title}
        </Link>
        <span>/</span>
        <span style={{ color: "var(--text-secondary)" }}>{lesson.title}</span>
      </nav>

      {/* Lesson Header */}
      <div className="mb-10 animate-fade-in-delay-1">
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-[10px] font-medium px-2 py-0.5 rounded-full border"
            style={{ borderColor: module.accent, color: module.accent }}
          >
            Lesson {currentIndex + 1} of {lessons.length}
          </span>
          {completed && (
            <span
              className="text-[10px] font-medium px-2 py-0.5 rounded-full"
              style={{ backgroundColor: "var(--correct-bg)", color: "var(--correct)" }}
            >
              Completed
            </span>
          )}
        </div>
        <h1
          className="text-2xl md:text-3xl font-bold mb-3"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--text-primary)" }}
        >
          {lesson.title}
        </h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {lesson.description}
        </p>
      </div>

      {/* Content */}
      <div className="animate-fade-in-delay-2">
        <LessonContent content={lesson.content} />
      </div>

      {/* Quiz */}
      {lesson.quiz && lesson.quiz.length > 0 && (
        <QuizSection
          quiz={lesson.quiz}
          moduleSlug={moduleSlug}
          lessonSlug={lessonSlug}
          onComplete={handleQuizComplete}
        />
      )}

      {/* Mark Complete + Navigation */}
      <div className="mt-14 pt-6 border-t" style={{ borderColor: "var(--border-primary)" }}>
        {!completed && (
          <button
            onClick={handleMarkComplete}
            className="w-full py-3 rounded-lg text-sm font-medium mb-6 transition-all cursor-pointer border-0"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--background)",
            }}
          >
            Mark as Complete
          </button>
        )}

        <div className="flex items-center justify-between">
          {prevLesson ? (
            <Link
              href={`/${moduleSlug}/${prevLesson.slug}`}
              className="text-xs no-underline hover:underline"
              style={{ color: "var(--text-tertiary)" }}
            >
              &larr; {prevLesson.title}
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              href={`/${moduleSlug}/${nextLesson.slug}`}
              className="text-xs no-underline hover:underline text-right"
              style={{ color: "var(--text-tertiary)" }}
            >
              {nextLesson.title} &rarr;
            </Link>
          ) : (
            <Link
              href={`/${moduleSlug}`}
              className="text-xs no-underline hover:underline"
              style={{ color: "var(--text-tertiary)" }}
            >
              Back to {module.title} &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
