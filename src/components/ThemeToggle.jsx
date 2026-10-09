import { Monitor, Moon, Sun } from 'lucide-react';

const OPTIONS = [
  { id: 'light', label: 'Terang', Icon: Sun, hint: 'Mode terang' },
  { id: 'dark', label: 'Gelap', Icon: Moon, hint: 'Mode gelap' },
  { id: 'auto', label: 'Otomatis', Icon: Monitor, hint: 'Ikuti sistem' },
];

export default function ThemeToggle({ theme, setTheme, compact = false }) {
  const activeIndex = OPTIONS.findIndex((option) => option.id === theme);
  const activeOption = OPTIONS[activeIndex] ?? OPTIONS[2];
  const nextOption = OPTIONS[(activeIndex + 1) % OPTIONS.length] ?? OPTIONS[0];
  const ActiveIcon = activeOption.Icon;

  return (
    <>
      <div
        role="group"
        aria-label="Pilih tema warna"
        className="theme-toggle-desktop inline-flex items-center gap-1 rounded-xl p-1"
        style={{ border: '1px solid var(--app-line)', background: 'var(--app-surface)' }}
      >
        {OPTIONS.map(({ id, label, Icon, hint }) => {
          const active = theme === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTheme(id)}
              aria-pressed={active}
              title={hint}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition"
              style={
                active
                  ? { background: 'var(--app-accent-bg)', color: '#fff' }
                  : { background: 'transparent', color: 'var(--app-text)' }
              }
            >
              <Icon size={16} aria-hidden="true" />
              {!compact && <span>{label}</span>}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="theme-toggle-mobile"
        onClick={() => setTheme(nextOption.id)}
        aria-label={`Tema ${activeOption.label}. Ganti ke ${nextOption.label}`}
        title={`Tema ${activeOption.label}. Ketuk untuk ${nextOption.label.toLowerCase()}`}
      >
        <ActiveIcon size={19} aria-hidden="true" />
      </button>
    </>
  );
}
