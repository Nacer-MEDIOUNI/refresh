"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

export default function MultipleChoice({ question, options, correct, explanation, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    onAnswer?.(selected === correct);
  };

  const isCorrect = selected === correct;

  return (
    <div className="rounded-xl border border-[var(--border-primary)] p-6 bg-[var(--surface-primary)]">
      <p className="font-medium mb-4" style={{ color: "var(--text-primary)" }}>
        {question}
      </p>

      <div className="space-y-2 mb-4">
        {options.map((option, i) => {
          let borderColor = "var(--border-primary)";
          let bg = "transparent";

          if (submitted) {
            if (i === correct) {
              borderColor = "var(--correct)";
              bg = "var(--correct-bg)";
            } else if (i === selected && i !== correct) {
              borderColor = "var(--incorrect)";
              bg = "var(--incorrect-bg)";
            }
          } else if (i === selected) {
            borderColor = "var(--accent)";
            bg = "var(--surface-secondary)";
          }

          return (
            <button
              key={i}
              onClick={() => !submitted && setSelected(i)}
              disabled={submitted}
              className="w-full text-left px-4 py-3 rounded-lg border transition-all text-sm cursor-pointer disabled:cursor-default flex items-center gap-3"
              style={{ borderColor, backgroundColor: bg }}
            >
              <span
                className="w-6 h-6 rounded-full border flex items-center justify-center text-xs flex-shrink-0"
                style={{
                  borderColor: submitted && i === correct ? "var(--correct)" : borderColor,
                  color: "var(--text-tertiary)",
                }}
              >
                {submitted && i === correct ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : submitted && i === selected ? <X className="w-3.5 h-3.5" strokeWidth={2.5} /> : String.fromCharCode(65 + i)}
              </span>
              <span style={{ color: "var(--text-secondary)" }}>{option}</span>
            </button>
          );
        })}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={selected === null}
          className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--background)",
          }}
        >
          Check Answer
        </button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 p-4 rounded-lg"
            style={{
              backgroundColor: isCorrect ? "var(--correct-bg)" : "var(--incorrect-bg)",
              borderLeft: `3px solid ${isCorrect ? "var(--correct)" : "var(--incorrect)"}`,
            }}
          >
            <p className="text-sm font-medium mb-1" style={{ color: isCorrect ? "var(--correct)" : "var(--incorrect)" }}>
              {isCorrect ? "Correct!" : "Not quite."}
            </p>
            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
              {explanation}
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
