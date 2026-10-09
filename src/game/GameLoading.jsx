import { useEffect, useState } from "react";
import { profile } from "../data/portfolio";

/** Fallback saat chunk game masih diunduh. */
export default function GameLoading() {
    return (
        <div className="game-root grid place-items-center">
            <div className="init-grid pointer-events-none absolute inset-0" />
            <div className="relative text-center px-6">
                <p className="game-mono text-sm font-bold tracking-[0.4em]" style={{ color: "var(--game-accent-soft)" }}>INITIALIZING</p>
                <p className="game-mono mt-2 text-2xl font-bold tracking-[0.2em]" style={{ color: "var(--game-text)" }}>
                    {profile.brand}
                </p>
                <div className="mx-auto mt-6 h-1.5 w-56 overflow-hidden rounded-full" style={{ background: "rgba(234,240,255,0.16)" }}>
                    <div className="load-bar h-full w-1/3 rounded-full" style={{ background: "#3b82f6" }} />
                </div>
            </div>
        </div>
    );
}

const STAGES = [
    { at: 0, text: "Loading World..." },
    { at: 28, text: "Loading Projects..." },
    { at: 52, text: "Loading Skills..." },
    { at: 72, text: "Loading Experience..." },
    { at: 88, text: "Loading Education & Achievements..." },
    { at: 100, text: "Ready." },
];

export function LoadingScreen({ onEnter }) {
    const [pct, setPct] = useState(0);
    const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    useEffect(() => {
        let raf;
        const start = performance.now();
        const dur = reduce ? 350 : 1350;
        const tick = (t) => {
            const p = Math.min(100, ((t - start) / dur) * 100);
            setPct(p);
            if (p < 100) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [reduce]);

    const done = pct >= 100;
    const stage = [...STAGES].reverse().find((s) => pct >= s.at) || STAGES[0];

    return (
        <div className="game-root grid place-items-center overflow-hidden">
            <div className="init-grid pointer-events-none absolute inset-0" />
            <div className="relative w-[min(92vw,560px)] px-6 text-center">
                <p className="game-mono text-[12px] font-bold tracking-[0.45em]" style={{ color: "var(--game-accent-soft)" }}>INITIALIZING</p>
                <h1 className="game-mono mt-2 text-3xl font-extrabold tracking-[0.16em] sm:text-4xl" style={{ color: "var(--game-text)" }}>
                    {profile.brand}
                </h1>
                <p className="mt-2 text-[13px] font-semibold" style={{ color: "var(--game-muted)" }}>{profile.name} — {profile.title}</p>

                <div className="mt-8 space-y-1.5 text-left game-mono text-[14px]" style={{ color: "#d1fae5" }}>
                    {STAGES.filter((s) => pct >= s.at && s.at < 100).map((s) => (
                        <p key={s.text}>
                            <span style={{ color: "var(--game-accent-2)" }}>✓</span> {s.text}
                        </p>
                    ))}
                    {!done && <p style={{ color: "var(--game-text)" }}>› {stage.text}<span className="blink">_</span></p>}
                </div>

                <div className="mt-6">
                    <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ background: "rgba(234,240,255,0.16)" }} role="progressbar" aria-valuenow={Math.floor(pct)} aria-valuemin={0} aria-valuemax={100} aria-label="Memuat dunia game">
                        <div
                            className="load-bar h-full rounded-full transition-[width] duration-100"
                            style={{ width: `${pct}%`, background: "linear-gradient(90deg,#2563eb,#38bdf8)" }}
                        />
                    </div>
                    <div className="mt-2 flex justify-between game-mono text-[12px] font-semibold" style={{ color: "var(--game-muted)" }}>
                        <span>{done ? "100%" : `${Math.floor(pct)}%`}</span>
                        <span>static build · no backend</span>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={onEnter}
                    disabled={!done}
                    className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-bold tracking-[0.14em] transition disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{ background: "linear-gradient(135deg,#2563eb,#38bdf8)", color: "#fff", minHeight: 52, boxShadow: "0 12px 28px rgba(37,99,235,0.4)" }}
                >
                    {done ? "ENTER WORLD →" : "MENYIAPKAN DUNIA…"}
                </button>

                <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                    Semua informasi di dunia ini juga tersedia pada mode portfolio normal. Di ponsel: gunakan joystick kiri + tombol INTERACT kanan.
                </p>
            </div>
        </div>
    );
}
