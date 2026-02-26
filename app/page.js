"use client";

import { modules } from "@/app/data/modules";
import { useProgress } from "@/app/hooks/useProgress";
import ModuleCard from "@/app/components/modules/ModuleCard";

export default function HomePage() {
  const { getModuleProgress } = useProgress();

  return (
    <div className="px-4 md:px-10">
      {/* Hero */}
      <section className="pt-12 pb-20 md:pt-16 md:pb-28 max-w-2xl">
        <p
          className="text-xs font-medium tracking-widest uppercase mb-6 animate-fade-in"
          style={{ color: "var(--text-tertiary)" }}
        >
          For design engineers &amp; frontend professionals
        </p>

        <h1
          className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6 animate-fade-in-delay-1"
          style={{ fontFamily: "var(--font-playfair)", color: "var(--text-primary)" }}
        >
          Strengthen what you already know.
        </h1>

        <p
          className="text-base md:text-lg leading-relaxed animate-fade-in-delay-2"
          style={{ color: "var(--text-secondary)" }}
        >
          Growth without reinforcement leads to fragile knowledge. Refresh is a structured way to revisit the fundamentals that matter,with clarity, not checklists.
        </p>
      </section>

      {/* Modules Grid */}
      <section className="pb-20">
        <h2
          className="text-xs font-medium tracking-widest uppercase mb-8 animate-fade-in-delay-3"
          style={{ color: "var(--text-tertiary)", fontFamily: "var(--font-inter)" }}
        >
          Modules
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {modules.map((mod) => (
            <ModuleCard
              key={mod.slug}
              module={mod}
              progress={getModuleProgress(mod.slug, mod.lessonCount)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
