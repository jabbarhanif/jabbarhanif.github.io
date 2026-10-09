const OPTIONS = [
  { id: "light", label: "Terang", icon: "☀️", hint: "Mode terang" },
  { id: "dark", label: "Gelap", icon: "🌙", hint: "Mode gelap" },
  { id: "auto", label: "Otomatis", icon: "🌓", hint: "Ikuti sistem" },
];

export default function ThemeToggle({ theme, setTheme, compact = false }) {
  return (
    <div
      role="group"
      aria-label="Pilih tema warna"
      className="inline-flex items-center gap-1 rounded-xl p-1"
      style={{ border: "1px solid var(--app-line)", background: "var(--app-surface)" }}
    >
      {OPTIONS.map((o) => {
        const active = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => setTheme(o.id)}
            aria-pressed={active}
            title={o.hint}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition"
            style={
              active
                ? { background: "var(--app-accent-bg)", color: "#fff" }
                : { background: "transparent", color: "var(--app-text)" }
            }
          >
            <span aria-hidden="true">{o.icon}</span>
            {!compact && <span>{o.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
