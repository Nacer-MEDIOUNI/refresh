"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "refresh-progress";

function getStored() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function setStored(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useProgress() {
  const [progress, setProgress] = useState({});

  useEffect(() => {
    setProgress(getStored());
  }, []);

  const markComplete = useCallback((moduleSlug, lessonSlug) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [moduleSlug]: {
          ...prev[moduleSlug],
          [lessonSlug]: {
            ...prev[moduleSlug]?.[lessonSlug],
            completed: true,
          },
        },
      };
      setStored(next);
      return next;
    });
  }, []);

  const saveQuizScore = useCallback((moduleSlug, lessonSlug, score) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        [moduleSlug]: {
          ...prev[moduleSlug],
          [lessonSlug]: {
            ...prev[moduleSlug]?.[lessonSlug],
            quizScore: score,
          },
        },
      };
      setStored(next);
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (moduleSlug, lessonSlug) => {
      return progress[moduleSlug]?.[lessonSlug]?.completed === true;
    },
    [progress]
  );

  const getQuizScore = useCallback(
    (moduleSlug, lessonSlug) => {
      return progress[moduleSlug]?.[lessonSlug]?.quizScore ?? null;
    },
    [progress]
  );

  const getModuleProgress = useCallback(
    (moduleSlug, totalLessons) => {
      const moduleData = progress[moduleSlug] || {};
      const completed = Object.values(moduleData).filter(
        (l) => l.completed
      ).length;
      return {
        completed,
        total: totalLessons,
        percentage: totalLessons > 0 ? Math.round((completed / totalLessons) * 100) : 0,
      };
    },
    [progress]
  );

  const resetProgress = useCallback(() => {
    setProgress({});
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    progress,
    markComplete,
    saveQuizScore,
    isComplete,
    getQuizScore,
    getModuleProgress,
    resetProgress,
  };
}
