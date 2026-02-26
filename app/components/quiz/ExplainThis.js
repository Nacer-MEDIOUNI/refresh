"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ExplainThis({ prompt, keyPoints, onAnswer }) {
  const [revealed, setRevealed] = useState(false);
  const [checked, setChecked] = useState([]);

  const handleReveal = () => {
    setRevealed(true);
    onAnswer?.(true);
  };

  const togglePoint = (i) => {
    setChecked((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  return (
    <div className="rounded-xl border border-[var(--border-primary)] p-6 bg-[var(--surface-primary)]">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ backgroundColor: "var(--callout-info-bg)", color: "var(--callout-info)" }}>
          Explain This
        </span>
      </div>

      <p className="font-medium mb-4" style={{ color: "var(--text-primary)" }}>
        {prompt}
      </p>

      <p className="text-sm mb-4" style={{ color: "var(--text-tertiary)" }}>
        Think about your answer first, then reveal the key points to check yourself.
      </p>

      {!revealed ? (
        <button
          onClick={handleReveal}
          className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer border border-[var(--border-primary)] hover:border-[var(--text-tertiary)]"
          style={{ color: "var(--text-primary)", backgroundColor: "var(--surface-secondary)" }}
        >
          Reveal Key Points
        </button>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <p className="text-xs font-medium mb-2" style={{ color: "var(--text-tertiary)" }}>
              Check the points you mentioned:
            </p>
            {keyPoints.map((point, i) => (
              <motion.label
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors hover:bg-[var(--surface-secondary)]"
              >
                <input
                  type="checkbox"
                  checked={checked.includes(i)}
                  onChange={() => togglePoint(i)}
                  className="mt-0.5 accent-[var(--correct)]"
                />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {point}
                </span>
              </motion.label>
            ))}
            <p className="text-xs mt-3 pt-3 border-t border-[var(--border-primary)]" style={{ color: "var(--text-tertiary)" }}>
              {checked.length}/{keyPoints.length} points covered
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
