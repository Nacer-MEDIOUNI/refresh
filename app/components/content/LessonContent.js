import { X, Check } from "lucide-react";
import CodeBlock from "./CodeBlock";
import Callout from "./Callout";

function Comparison({ bad, good, explanation }) {
  return (
    <div className="my-8 grid md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-[var(--incorrect)]/20 overflow-hidden">
        <div className="px-4 py-2 text-xs font-medium flex items-center gap-2" style={{ background: "var(--incorrect-bg)", color: "var(--incorrect)" }}>
          <X className="w-3.5 h-3.5" strokeWidth={2.5} /> {bad.label || "Avoid"}
        </div>
        <pre className="p-4 overflow-x-auto bg-[var(--code-bg)]">
          <code className="text-sm font-mono whitespace-pre" style={{ color: "var(--text-secondary)" }}>{bad.code}</code>
        </pre>
      </div>
      <div className="rounded-xl border border-[var(--correct)]/20 overflow-hidden">
        <div className="px-4 py-2 text-xs font-medium flex items-center gap-2" style={{ background: "var(--correct-bg)", color: "var(--correct)" }}>
          <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> {good.label || "Better"}
        </div>
        <pre className="p-4 overflow-x-auto bg-[var(--code-bg)]">
          <code className="text-sm font-mono whitespace-pre" style={{ color: "var(--text-secondary)" }}>{good.code}</code>
        </pre>
      </div>
      {explanation && (
        <p className="md:col-span-2 text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
          {explanation}
        </p>
      )}
    </div>
  );
}

export default function LessonContent({ content }) {
  return (
    <div className="space-y-1">
      {content.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i} className="text-base leading-relaxed my-4" style={{ color: "var(--text-secondary)" }}>
                {block.text}
              </p>
            );

          case "heading":
            if (block.level === 2) {
              return (
                <h2 key={i} className="text-2xl font-bold mt-12 mb-4" style={{ color: "var(--text-primary)" }}>
                  {block.text}
                </h2>
              );
            }
            return (
              <h3 key={i} className="text-lg font-semibold mt-8 mb-3" style={{ color: "var(--text-primary)" }}>
                {block.text}
              </h3>
            );

          case "code":
            return (
              <CodeBlock
                key={i}
                code={block.code}
                language={block.language}
                caption={block.caption}
              />
            );

          case "callout":
            return <Callout key={i} variant={block.variant} text={block.text} />;

          case "comparison":
            return (
              <Comparison
                key={i}
                bad={block.bad}
                good={block.good}
                explanation={block.explanation}
              />
            );

          case "list":
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag
                key={i}
                className={`my-4 pl-6 space-y-2 ${block.ordered ? "list-decimal" : "list-disc"}`}
              >
                {block.items.map((item, j) => (
                  <li key={j} className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {item}
                  </li>
                ))}
              </Tag>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
