export default function Footer() {
  return (
    <footer
      className="border-t mt-auto"
      style={{ borderColor: "var(--border-primary)" }}
    >
      <div className="px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
          Built by a design engineer, for design engineers.
        </p>
        <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
          Refresh. Strengthen what you already know.
        </p>
      </div>
    </footer>
  );
}
