import { Lightbulb, AlertTriangle, Info } from "lucide-react";

const config = {
  tip: { Icon: Lightbulb, label: "Tip" },
  warning: { Icon: AlertTriangle, label: "Warning" },
  info: { Icon: Info, label: "Note" },
};

export default function Callout({ variant = "info", text }) {
  const { Icon, label } = config[variant] || config.info;

  return (
    <div
      className="my-6 rounded-xl overflow-hidden border"
      style={{
        borderColor: `color-mix(in srgb, var(--callout-${variant}) 25%, transparent)`,
        backgroundColor: `var(--callout-${variant}-bg)`,
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide uppercase"
        style={{
          color: `var(--callout-${variant})`,
          borderBottom: `1px solid color-mix(in srgb, var(--callout-${variant}) 15%, transparent)`,
        }}
      >
        <Icon className="w-3.5 h-3.5" strokeWidth={2} />
        {label}
      </div>
      <div className="px-4 py-3">
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {text}
        </p>
      </div>
    </div>
  );
}
