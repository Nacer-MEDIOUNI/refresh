import Link from "next/link";
import { Check } from "lucide-react";

export default function LessonCard({ lesson, moduleSlug, isComplete, index }) {
  return (
    <div className="animate-card-in">
      <Link
        href={`/${moduleSlug}/${lesson.slug}`}
        className="flex items-center gap-4 group rounded-xl border p-4 transition-all duration-300 no-underline hover:bg-[var(--surface-secondary)]"
        style={{ borderColor: "var(--border-secondary)", backgroundColor: "var(--surface-primary)" }}
      >
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0 border transition-colors"
          style={{
            borderColor: isComplete ? "var(--correct)" : "var(--border-primary)",
            backgroundColor: isComplete ? "var(--correct-bg)" : "transparent",
            color: isComplete ? "var(--correct)" : "var(--text-tertiary)",
          }}
        >
          {isComplete ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : index + 1}
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className="text-sm font-medium group-hover:translate-x-0.5 transition-transform"
            style={{ color: "var(--text-primary)" }}
          >
            {lesson.title}
          </h3>
          <p className="text-xs mt-0.5 truncate" style={{ color: "var(--text-tertiary)" }}>
            {lesson.description}
          </p>
        </div>

        <span
          className="text-sm opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
          style={{ color: "var(--text-tertiary)" }}
        >
          &rarr;
        </span>
      </Link>
    </div>
  );
}
