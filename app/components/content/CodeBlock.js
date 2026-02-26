"use client";

import { useState } from "react";

export default function CodeBlock({ code, language = "html", caption }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden border border-[var(--code-border)]">
      <div className="flex items-center justify-between px-4 py-2 bg-[var(--surface-secondary)] border-b border-[var(--code-border)]">
        <span
          className="text-xs font-mono uppercase tracking-wider"
          style={{ color: "var(--text-tertiary)" }}
        >
          {language}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs px-2 py-1 rounded-md border border-[var(--border-primary)] hover:border-[var(--text-tertiary)] transition-colors cursor-pointer bg-transparent"
          style={{ color: "var(--text-tertiary)" }}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto bg-[var(--code-bg)]">
        <code className="text-sm leading-relaxed font-mono whitespace-pre" style={{ color: "var(--text-secondary)" }}>
          {code}
        </code>
      </pre>
      {caption && (
        <div
          className="px-4 py-2 text-xs border-t border-[var(--code-border)] bg-[var(--surface-secondary)]"
          style={{ color: "var(--text-tertiary)" }}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
