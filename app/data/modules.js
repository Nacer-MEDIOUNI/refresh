export const modules = [
  {
    slug: "semantic-html",
    title: "Semantic HTML",
    description: "The foundation everything else sits on. Elements, landmarks, and meaning.",
    icon: "file-code",
    accent: "var(--module-html)",
    lessonCount: 5,
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    description: "Building interfaces that work for everyone. ARIA, keyboard, and screen readers.",
    icon: "eye",
    accent: "var(--module-a11y)",
    lessonCount: 5,
  },
  {
    slug: "seo",
    title: "SEO Foundations",
    description: "How search engines see your work. Beyond checklists, into real understanding.",
    icon: "search",
    accent: "var(--module-seo)",
    lessonCount: 5,
  },
  {
    slug: "performance",
    title: "Performance",
    description: "Making things fast. Core Web Vitals, loading strategies, and runtime optimization.",
    icon: "zap",
    accent: "var(--module-perf)",
    lessonCount: 5,
  },
  {
    slug: "ux-principles",
    title: "Core UX Principles",
    description: "The thinking behind the design. Mental models, feedback, and inclusive patterns.",
    icon: "lightbulb",
    accent: "var(--module-ux)",
    lessonCount: 5,
  },
];

export function getModule(slug) {
  return modules.find((m) => m.slug === slug);
}
