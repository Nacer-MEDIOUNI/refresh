"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import MultipleChoice from "./MultipleChoice";
import ExplainThis from "./ExplainThis";
import CodeReview from "./CodeReview";

export default function QuizSection({ quiz, moduleSlug, lessonSlug, onComplete }) {
  const [scores, setScores] = useState({});
  const totalQuestions = quiz.length;
  const answeredCount = Object.keys(scores).length;
  const correctCount = Object.values(scores).filter(Boolean).length;
  const allAnswered = answeredCount === totalQuestions;

  const handleAnswer = useCallback(
    (index, isCorrect) => {
      setScores((prev) => {
        const next = { ...prev, [index]: isCorrect };
        const newAnswered = Object.keys(next).length;
        if (newAnswered === totalQuestions) {
          const finalCorrect = Object.values(next).filter(Boolean).length;
          onComplete?.(finalCorrect);
        }
        return next;
      });
    },
    [totalQuestions, onComplete]
  );

  return (
    <div className="mt-16 pt-12 border-t border-[var(--border-primary)]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
            Check Your Understanding
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
            {totalQuestions} questions to test your recall
          </p>
        </div>

        {answeredCount > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-right"
          >
            <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
              {correctCount}/{totalQuestions}
            </p>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              answered
            </p>
          </motion.div>
        )}
      </div>

      <div className="space-y-6">
        {quiz.map((q, i) => {
          const props = {
            key: i,
            ...q,
            onAnswer: (correct) => handleAnswer(i, correct),
          };

          switch (q.type) {
            case "multiple-choice":
              return <MultipleChoice {...props} />;
            case "explain-this":
              return <ExplainThis {...props} />;
            case "code-review":
              return <CodeReview {...props} />;
            default:
              return null;
          }
        })}
      </div>

      {allAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 p-6 rounded-xl text-center border border-[var(--border-primary)] bg-[var(--surface-primary)]"
        >
          <p className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            {correctCount === totalQuestions ? "Perfect!" : correctCount >= totalQuestions / 2 ? "Nice work!" : "Keep practicing!"}
          </p>
          <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
            You got {correctCount} out of {totalQuestions} questions right.
          </p>
        </motion.div>
      )}
    </div>
  );
}
