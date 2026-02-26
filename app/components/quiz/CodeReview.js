"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CodeReview({ code, question, issues, betterVersion, onAnswer }) {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    onAnswer?.(true);
  };

  return (
    <div className="rounded-xl border border-[var(--border-primary)] p-6 bg-[var(--surface-primary)]">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: "var(--callout-warning-bg)", color: "var(--callout-warning)" }}>
          Code Review
        </span>
      </div>

      <p className="font-medium mb-4" style={{ color: "var(--text-primary)" }}>
        {question}
      </p>

      <pre className="p-4 rounded-lg overflow-x-auto mb-4 bg-[var(--code-bg)] border border-[var(--code-border)]">
        <code className="text-sm font-mono whitespace-pre" style={{ color: "var(--text-secondary)" }}>
          {code}
        </code>
      </pre>

      {!revealed ? (
        <button
          onClick={handleReveal}
          className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-[var(--border-primary)] hover:border-[var(--text-tertiary)]"
          style={{ color: "var(--text-primary)", backgroundColor: "var(--surface-secondary)" }}
        >
          Reveal Issues
        </button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div>
              <p className="text-xs font-medium mb-2" style={{ color: "var(--incorrect)" }}>
                Issues found:
              </p>
              <ul className="space-y-1.5">
                {issues.map((issue, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span style={{ color: "var(--incorrect)" }}>•</span>
                    <span style={{ color: "var(--text-secondary)" }}>{issue}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium mb-2" style={{ color: "var(--correct)" }}>
                Better approach:
              </p>
              <pre className="p-4 rounded-lg overflow-x-auto bg-[var(--code-bg)] border border-[var(--correct)]/20">
                <code className="text-sm font-mono whitespace-pre" style={{ color: "var(--text-secondary)" }}>
                  {betterVersion}
                </code>
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
