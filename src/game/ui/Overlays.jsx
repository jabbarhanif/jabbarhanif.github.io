import { useEffect, useRef, useState } from "react";
import { AREAS, QUEST_OBJECTIVES, WORLD } from "../engine/world";
import { profile, portfolioData as data } from "../../data/portfolio";

/* ------------------------------------------------------------------ MINIMAP */
export function MiniMap({ x, y, w = 168 }) {
    const h = (w * WORLD.h) / WORLD.w;
    const px = ((Number(x) || 0) / WORLD.w) * 100;
    const py = ((Number(y) || 0) / WORLD.h) * 100;

    return (
        <div
            className="relative overflow-hidden rounded-lg backdrop-blur"
            style={{
                width: w,
                height: h,
                border: "1px solid var(--game-line)",
                background: "rgba(10,18,40,0.88)",
            }}
            aria-label="Mini map"
        >
            {AREAS.map((a) => (
                <div
                    key={a.id}
                    title={a.label}
                    className="absolute rounded-[3px]"
                    style={{
                        left: `${(a.x / WORLD.w) * 100}%`,
                        top: `${(a.y / WORLD.h) * 100}%`,
                        width: `${(a.w / WORLD.w) * 100}%`,
                        height: `${(a.h / WORLD.h) * 100}%`,
                        border: `1px solid ${a.accent}`,
                        background: `${a.accent}33`,
                    }}
                />
            ))}
            <div
                className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ left: `${px}%`, top: `${py}%`, background: "#fff", boxShadow: "0 0 0 2px rgba(59,130,246,0.95)" }}
            />
            <span className="absolute bottom-1 left-1.5 game-mono text-[8px] tracking-widest" style={{ color: "var(--game-faint)" }}>
                MAP
            </span>
        </div>
    );
}

/* -------------------------------------------------------------------- JOYSTICK */
function Joystick({ onMove }) {
    const baseRef = useRef(null);
    const [knob, setKnob] = useState({ x: 0, y: 0 });
    const activeId = useRef(null);

    const compute = (e) => {
        const el = baseRef.current;
        if (!el || typeof onMove !== "function") return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const max = rect.width / 2 - 26;
        let dx = e.clientX - cx;
        let dy = e.clientY - cy;
        const len = Math.hypot(dx, dy) || 1;
        const clamped = Math.min(1, len / max);
        dx = (dx / len) * max * clamped;
        dy = (dy / len) * max * clamped;
        setKnob({ x: dx, y: dy });
        const mag = Math.min(1, len / max);
        if (mag < 0.18) onMove({ x: 0, y: 0 });
        else onMove({ x: dx / max || 0, y: dy / max || 0, mag });
    };

    const end = () => {
        activeId.current = null;
        setKnob({ x: 0, y: 0 });
        try { onMove?.({ x: 0, y: 0 }); } catch { /* abaikan */ }
    };

    return (
        <div
            ref={baseRef}
            className="joy-base"
            style={{ touchAction: "none", userSelect: "none", WebkitUserSelect: "none" }}
            onPointerDown={(e) => {
                activeId.current = e.pointerId;
                try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* abaikan */ }
                compute(e);
            }}
            onPointerMove={(e) => {
                if (activeId.current === e.pointerId) compute(e);
            }}
            onPointerUp={end}
            onPointerCancel={end}
            onContextMenu={(e) => e.preventDefault()}
            aria-label="Joystick gerakan: geser untuk berjalan"
        >
            <div
                className="joy-knob"
                style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
            />
            <span className="sr-only">Geser untuk bergerak</span>
        </div>
    );
}

/* ----------------------------------------------------------------------- HUD */
export default function Hud({
    state,
    discovered,
    pct,
    onMap,
    onQuest,
    onMenu,
    onExit,
    onInteract,
    onJoy,
    touch,
    toast,
}) {
    // ---- guard anti blank-putih: semua props boleh kosong/tidak lengkap ----
    const safeState = state && typeof state === "object" ? state : {};
    const nearbyRaw = safeState.nearby ?? null;
    const nearby = nearbyRaw && typeof nearbyRaw === "object" ? nearbyRaw : null;
    // Bot/NPC memakai `name`, objek lain memakai `label` — dukung keduanya.
    const nearbyLabel = String(nearby?.label ?? nearby?.name ?? "").trim() || "Objek";
    const nearbyAction = String(nearby?.action ?? "LIHAT").trim() || "LIHAT";
    const shortLabel = nearbyLabel.length > 26 ? nearbyLabel.slice(0, 25) + "…" : nearbyLabel;

    const objectives = Array.isArray(QUEST_OBJECTIVES) ? QUEST_OBJECTIVES : [];
    const safeDiscovered = Array.isArray(discovered) ? discovered : [];
    const done = safeDiscovered.length;
    const safePct = Math.max(0, Math.min(100, Number(pct) || 0));
    const px = Number(safeState.x) || 0;
    const py = Number(safeState.y) || 0;
    const areaLabel = safeState.area
        ? (AREAS.find((a) => a.id === safeState.area)?.label ?? "OUTSIDE ZONE")
        : "OUTSIDE ZONE";

    return (
        <div className="pointer-events-none absolute inset-0 z-[210] select-none">
            {/* kiri atas: identitas + progress + zona */}
            <div className="absolute left-3 top-3 flex flex-col gap-1.5 sm:left-4 sm:top-4 sm:gap-2">
                <div className="hud-chip pointer-events-auto">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span className="game-mono tracking-[0.16em]" style={{ color: "var(--game-text)" }}>{profile.brand}</span>
                </div>
                <div className="pointer-events-auto w-[160px] rounded-xl px-2.5 py-2 backdrop-blur sm:w-[184px] sm:px-3"
                    style={{ border: "1px solid var(--game-line)", background: "rgba(10,18,40,0.88)" }}>
                    <div className="flex items-center justify-between text-[11px] font-bold tracking-wider" style={{ color: "var(--game-muted)" }}>
                        <span>EXPLORED</span>
                        <span className="game-mono" style={{ color: "var(--game-accent-soft)" }}>{safePct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(234,240,255,0.16)" }} role="progressbar" aria-valuenow={safePct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress eksplorasi">
                        <div
                            className="h-full rounded-full transition-[width] duration-500"
                            style={{ width: `${safePct}%`, background: "linear-gradient(90deg,#3b82f6,#38bdf8)" }}
                        />
                    </div>
                    <div className="mt-1 text-[11px] font-semibold" style={{ color: "var(--game-muted)" }}>
                        {done} / {objectives.length} area
                    </div>
                </div>
                <div className="w-fit rounded-lg px-2 py-1 text-[10px] font-bold tracking-[0.16em] backdrop-blur sm:text-[11px]"
                    style={{ border: "1px solid var(--game-line)", background: "rgba(10,18,40,0.82)", color: "var(--game-muted)" }}>
                    {areaLabel}
                </div>
            </div>

            {/* kanan atas: aksi */}
            <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1.5 sm:right-4 sm:top-4">
                <button type="button" className="hud-btn pointer-events-auto" onClick={onMap} style={{ minHeight: touch ? 44 : undefined }}>
                    🗺 MAP
                </button>
                <button
                    type="button"
                    className="hud-btn pointer-events-auto hidden sm:inline-flex"
                    onClick={onQuest}
                >
                    📋 QUEST
                </button>
                <button
                    type="button"
                    className="hud-btn pointer-events-auto sm:hidden"
                    onClick={onMenu}
                    aria-label="Buka menu"
                    style={{ minHeight: 44, minWidth: 44 }}
                >
                    ☰
                </button>
                <button
                    type="button"
                    className="hud-btn pointer-events-auto hud-btn-accent"
                    onClick={onExit}
                    style={{ minHeight: touch ? 44 : undefined }}
                >
                    <span className="sm:hidden">← EXIT</span>
                    <span className="hidden sm:inline">← NORMAL VIEW</span>
                </button>
            </div>

            {/* minimap (selalu tampil, lebih kecil di layar sempit) */}
            <div className="pointer-events-none absolute right-3 top-[64px] sm:right-4 sm:top-[66px]">
                <MiniMap x={px} y={py} w={touch ? 104 : 168} />
            </div>

            {/* toast */}
            {toast && (
                <div className="game-toast absolute bottom-[248px] left-1/2 max-w-[88vw] -translate-x-1/2 rounded-xl px-4 py-2.5 text-center text-[13px] font-bold shadow-lg sm:bottom-28"
                    role="status" aria-live="polite"
                    style={{ border: "1px solid rgba(59,130,246,0.55)", background: "rgba(10,18,40,0.96)", color: "var(--game-text)" }}>
                    {String(toast)}
                </div>
            )}

            {/* prompt interaksi — aman walau label/action hilang */}
            {nearby && (
                <div
                    className={`absolute left-1/2 max-w-[92vw] -translate-x-1/2 ${
                        touch ? "bottom-[186px]" : "bottom-16"
                    }`}
                >
                    <button
                        type="button"
                        onClick={onInteract}
                        className="hud-btn hud-btn-accent pointer-events-auto game-mono !px-5 !py-3.5 !text-[13px] sm:!text-[14px]"
                    >
                        {touch ? "TAP" : "[E]"} {nearbyAction} · {shortLabel}
                    </button>
                </div>
            )}

            {/* kontrol */}
            {touch ? (
                <>
                    <div className="pointer-events-auto absolute bottom-5 left-5" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
                        <Joystick onMove={onJoy} />
                        <p className="mt-2 text-center text-[10px] font-semibold" style={{ color: "var(--game-muted)" }}>
                            GESER = JALAN
                        </p>
                    </div>
                    <div className="pointer-events-auto absolute bottom-7 right-5 flex flex-col items-center gap-2" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
                        <button
                            type="button"
                            className="act-btn"
                            data-disabled={nearby ? "false" : "true"}
                            aria-label={nearby ? `Interaksi: ${nearbyAction} ${nearbyLabel}` : "Belum ada objek di dekatmu"}
                            onPointerDown={(e) => {
                                e.preventDefault();
                                try { onInteract?.(); } catch { /* abaikan */ }
                            }}
                        >
                            {nearby ? "INTERACT" : "READY"}
                        </button>
                        <p className="text-center text-[10px] font-semibold" style={{ color: "var(--game-muted)", maxWidth: 110 }}>
                            {nearby ? `${nearbyAction} · ${shortLabel}` : "Dekati objek / bot"}
                        </p>
                    </div>
                </>
            ) : (
                <div className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-xl px-3 py-2 text-[12px] font-semibold backdrop-blur sm:flex"
                    style={{ border: "1px solid var(--game-line)", background: "rgba(10,18,40,0.85)", color: "var(--game-muted)" }}>
                    <span className="game-mono rounded px-1.5 py-0.5" style={{ background: "rgba(234,240,255,0.14)", color: "var(--game-text)" }}>W A S D</span>
                    <span>gerak</span>
                    <span className="game-mono rounded px-1.5 py-0.5" style={{ background: "rgba(234,240,255,0.14)", color: "var(--game-text)" }}>E</span>
                    <span>interaksi</span>
                    <span className="game-mono rounded px-1.5 py-0.5" style={{ background: "rgba(234,240,255,0.14)", color: "var(--game-text)" }}>M</span>
                    <span>peta</span>
                    <span className="game-mono rounded px-1.5 py-0.5" style={{ background: "rgba(234,240,255,0.14)", color: "var(--game-text)" }}>ESC</span>
                    <span>menu</span>
                </div>
            )}
        </div>
    );
}

/* ----------------------------------------------------------------- COMPLETION */
export function CompletionModal({ onClose, onContact, onExit }) {
    return (
        <div className="game-scrim fixed inset-0 z-[240] grid place-items-center p-4">
            <div className="game-panel w-[min(94vw,520px)] rounded-2xl p-6 text-center sm:p-8">
                <p className="game-mono text-[12px] font-bold tracking-[0.35em]" style={{ color: "var(--game-accent-2-soft)" }}>QUEST COMPLETE</p>
                <h2 className="mt-3 text-xl font-extrabold tracking-wide sm:text-2xl" style={{ color: "var(--game-text)" }}>
                    PORTFOLIO EXPLORATION COMPLETE
                </h2>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--game-muted)" }}>Kamu sudah mengenal Hanif lebih dekat. Semua info di sini sama dengan mode normal.</p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                    <button
                        type="button"
                        onClick={onContact}
                        className="rounded-xl px-5 py-3.5 text-sm font-bold transition"
                        style={{ background: "linear-gradient(135deg,#2563eb,#38bdf8)", color: "#fff", minHeight: 48 }}
                    >
                        [ CONTACT HANIF ]
                    </button>
                    <button
                        type="button"
                        onClick={onExit}
                        className="rounded-xl px-5 py-3.5 text-sm font-bold transition"
                        style={{ background: "rgba(234,240,255,0.1)", color: "var(--game-text)", border: "1px solid var(--game-line)", minHeight: 48 }}
                    >
                        [ VIEW NORMAL PORTFOLIO ]
                    </button>
                </div>
                <button type="button" onClick={onClose} className="mt-4 text-xs font-semibold underline underline-offset-4" style={{ color: "var(--game-muted)" }}>
                    lanjut menjelajah
                </button>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------------- MAP */
export function MapOverlay({ x, y, onTravel, onClose }) {
    const h = 300;
    const w = (h * WORLD.w) / WORLD.h;
    const areaBtns = [
        { id: "home", label: "About / Home" },
        { id: "skills", label: "Skills" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "education", label: "Education" },
        { id: "achievements", label: "Achievements" },
        { id: "contact", label: "Contact" },
    ];

    return (
        <div
            className="game-scrim fixed inset-0 z-[235] grid place-items-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Peta cepat"
        >
            <div
                className="game-panel w-[min(96vw,760px)] rounded-2xl p-5"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="game-mono text-sm font-bold tracking-[0.25em]" style={{ color: "var(--game-accent-soft)" }}>
                        MAP · FAST TRAVEL
                    </h2>
                    <button type="button" className="hud-btn" onClick={onClose}>
                        ✕ ESC
                    </button>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                    <div
                        className="relative shrink-0 overflow-hidden rounded-xl"
                        style={{ width: w, height: h, maxWidth: "100%", border: "1px solid var(--game-line)", background: "#050b1d" }}
                    >
                        {AREAS.map((a) => (
                            <button
                                key={a.id}
                                type="button"
                                onClick={() => onTravel(a.id)}
                                className="absolute rounded-md text-left transition hover:brightness-125"
                                style={{
                                    left: `${(a.x / WORLD.w) * 100}%`,
                                    top: `${(a.y / WORLD.h) * 100}%`,
                                    width: `${(a.w / WORLD.w) * 100}%`,
                                    height: `${(a.h / WORLD.h) * 100}%`,
                                    border: `2px solid ${a.accent}`,
                                    background: `${a.accent}2e`,
                                    padding: "3px 4px",
                                    fontSize: 9,
                                    fontWeight: 700,
                                    letterSpacing: "0.06em",
                                    color: "#eaf0ff",
                                    minHeight: 32,
                                }}
                            >
                                {a.label}
                            </button>
                        ))}
                        <div
                            className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                            style={{ left: `${((Number(x) || 0) / WORLD.w) * 100}%`, top: `${((Number(y) || 0) / WORLD.h) * 100}%`, background: "#fff", boxShadow: "0 0 0 3px rgba(59,130,246,0.95)" }}
                        />
                    </div>

                    <div className="grid flex-1 grid-cols-2 gap-2 self-start">
                        {areaBtns.map((a) => (
                            <button
                                key={a.id}
                                type="button"
                                onClick={() => onTravel(a.id)}
                                className="hud-btn justify-center !py-3"
                                style={{ minHeight: 44 }}
                            >
                                {a.label}
                            </button>
                        ))}
                    </div>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                    Ketuk nama area untuk teleport. Di ponsel, peta bisa digulir dan semua tombol minimal 44px.
                </p>
            </div>
        </div>
    );
}

/* -------------------------------------------------------------------- QUEST */
export function QuestOverlay({ discovered, pct, onClose, onContact, onExit, onTravel }) {
    const safeDiscovered = Array.isArray(discovered) ? discovered : [];
    const safePct = Math.max(0, Math.min(100, Number(pct) || 0));
    return (
        <div className="game-scrim fixed inset-0 z-[235] grid place-items-center p-4" onClick={onClose}>
            <div
                className="game-panel w-[min(94vw,460px)] rounded-2xl p-5"
                onClick={(e) => e.stopPropagation()}
                role="dialog" aria-modal="true" aria-label="Quest eksplorasi"
            >
                <div className="mb-4 flex items-center justify-between gap-3">
                    <h2 className="game-mono text-sm font-bold tracking-[0.22em]" style={{ color: "var(--game-accent-soft)" }}>
                        EXPLORE HANIF'S PORTFOLIO
                    </h2>
                    <button type="button" className="hud-btn" onClick={onClose} aria-label="Tutup quest">
                        ✕
                    </button>
                </div>

                <div className="mb-1 flex justify-between text-[12px] font-bold" style={{ color: "var(--game-muted)" }}>
                    <span>{safeDiscovered.length} / {QUEST_OBJECTIVES.length} selesai</span>
                    <span>{safePct}%</span>
                </div>
                <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full" style={{ background: "rgba(234,240,255,0.14)" }}>
                    <div
                        className="h-full transition-[width] duration-500"
                        style={{ width: `${safePct}%`, background: "linear-gradient(90deg,#22d3ee,#3b82f6)" }}
                    />
                </div>

                <ul className="space-y-2">
                    {QUEST_OBJECTIVES.map((o) => {
                        const ok = safeDiscovered.includes(o.id);
                        return (
                            <li key={o.id}>
                                <button
                                    type="button"
                                    onClick={() => onTravel(o.id === "about" ? "home" : o.id === "terminal" ? "home" : o.id)}
                                    className="flex w-full items-center gap-3 rounded-lg px-2 py-2.5 text-left text-sm transition hover:bg-white/5"
                                    style={{ minHeight: 44 }}
                                >
                                    <span
                                        className="grid h-6 w-6 shrink-0 place-items-center rounded border text-[12px] font-bold"
                                        style={ok
                                            ? { borderColor: "#34d399", background: "rgba(52,211,153,0.2)", color: "#a7f3d0" }
                                            : { borderColor: "var(--game-line)", color: "transparent" }}
                                        aria-hidden="true"
                                    >
                                        ✓
                                    </span>
                                    <span style={{ color: ok ? "var(--game-text)" : "var(--game-muted)", fontWeight: ok ? 700 : 500 }}>{o.label}</span>
                                    <span className="ml-auto text-[11px] font-bold" style={{ color: ok ? "#a7f3d0" : "var(--game-faint)" }}>
                                        {ok ? "SELESAI" : "→"}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                    <button
                        type="button"
                        className="hud-btn"
                        style={{ minHeight: 44 }}
                        onClick={() => {
                            onClose();
                            onContact();
                        }}
                    >
                        CONTACT HANIF
                    </button>
                    <button type="button" className="hud-btn" style={{ minHeight: 44 }} onClick={onExit}>
                        VIEW NORMAL PORTFOLIO
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------- MENU */
export function MenuOverlay({ onClose, onMap, onQuest, onTerminal, onExit, reduce, onToggleReduce }) {
    return (
        <div className="game-scrim fixed inset-0 z-[235] grid place-items-center p-4" onClick={onClose}>
            <div
                className="game-panel w-[min(94vw,400px)] rounded-2xl p-5"
                onClick={(e) => e.stopPropagation()}
                role="dialog" aria-modal="true" aria-label="Menu game"
            >
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="game-mono text-sm font-bold tracking-[0.25em]" style={{ color: "var(--game-accent-soft)" }}>MENU</h2>
                    <button type="button" className="hud-btn" onClick={onClose}>
                        ✕ ESC
                    </button>
                </div>
                <div className="grid gap-2">
                    <button type="button" className="hud-btn justify-center !py-3" style={{ minHeight: 48 }} onClick={onMap}>
                        🗺 MAP / FAST TRAVEL
                    </button>
                    <button type="button" className="hud-btn justify-center !py-3" style={{ minHeight: 48 }} onClick={onQuest}>
                        📋 QUEST
                    </button>
                    <button type="button" className="hud-btn justify-center !py-3" style={{ minHeight: 48 }} onClick={onTerminal}>
                        &gt;_ DEVELOPER TERMINAL
                    </button>
                    <button
                        type="button"
                        className="hud-btn justify-center !py-3"
                        style={{ minHeight: 48 }}
                        onClick={onToggleReduce}
                        aria-pressed={!!reduce}
                    >
                        {reduce ? "✓ " : ""}REDUCE MOTION
                    </button>
                    <button
                        type="button"
                        className="hud-btn hud-btn-accent justify-center !py-3"
                        style={{ minHeight: 48 }}
                        onClick={onExit}
                    >
                        ← EXIT GAME · NORMAL PORTFOLIO
                    </button>
                </div>
                <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                    Kontrol ponsel: <span className="game-mono font-bold" style={{ color: "var(--game-text)" }}>joystick kiri</span> untuk bergerak,{" "}
                    tombol <span className="game-mono font-bold" style={{ color: "var(--game-text)" }}>INTERACT</span> kanan untuk bicara/buka.{" "}
                    Desktop: <span className="game-mono">W A S D / Arrow</span> + <span className="game-mono">E</span>,{" "}
                    <span className="game-mono">M</span> peta, <span className="game-mono">Q</span> quest, <span className="game-mono">ESC</span> menu.
                </p>
            </div>
        </div>
    );
}

/* ---------------------------------------------------------------- TERMINAL */
const BANNER = [
    `${profile.brand} developer console`,
    "Ketik `help` untuk daftar perintah.",
    "",
];

export function TerminalOverlay({ onClose }) {
    const [lines, setLines] = useState(BANNER);
    const [value, setValue] = useState("");
    const inputRef = useRef(null);
    const scrollRef = useRef(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        const el = scrollRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [lines]);

    const push = (...l) => setLines((prev) => [...prev, ...l]);

    const run = (raw) => {
        const cmd = String(raw ?? "").trim();
        push(`> ${cmd}`);
        if (!cmd) return;

        const c = cmd.toLowerCase();
        if (c === "help") {
            push(
                "help        daftar perintah",
                "about       profil singkat",
                "skills      daftar teknologi",
                "projects    daftar project",
                "experience  pengalaman kerja",
                "education   pendidikan",
                "achievements pencapaian",
                "contact     cara menghubungi",
                "whoami      identitas",
                "clear       bersihkan layar",
                "exit        tutup terminal"
            );
        } else if (c === "about") {
            push(
                `${profile.name} — ${profile.title}.`,
                "Fokus: Game & Web interaktif, sejak 2021.",
                "C#, Unity3D, ReactJS, Flutter, Laravel, dan teknologi modern lainnya.",
                "Sering memimpin tim project interaktif, termasuk game event untuk Danone."
            );
        } else if (c === "skills") {
            push("Loading developer skills...");
            push("");
            const groups = {};
            for (const s of data.skills) (groups[s.group] ||= []).push(s.name);
            for (const [g, items] of Object.entries(groups)) push(`${g}: ${items.join(", ")}`);
        } else if (c === "projects") {
            push("");
            data.projects.forEach((p, i) => {
                push(`${String(i + 1).padStart(2, "0")}. ${p.title} — ${p.tech.join(", ")}`);
            });
            push(`total: ${data.projects.length} project`);
        } else if (c === "experience") {
            push("");
            data.experience.forEach((e) => {
                push(`${e.period} — ${e.company}`);
                push(`  ${e.role}`);
            });
        } else if (c === "education") {
            push("");
            data.education.forEach((e) => push(`${e.period} — ${e.institution}`));
        } else if (c === "achievements") {
            push("");
            data.achievements.forEach((a) => push(`• ${a.title} (${a.kind}, ${a.period})`));
        } else if (c === "contact") {
            push("");
            data.contacts.forEach((ct) => push(`${ct.label}: ${ct.value}`));
            data.socials.forEach((s) => push(`${s.label}: ${s.href}`));
        } else if (c === "whoami") {
            push(profile.name);
        } else if (c === "ls" || c === "dir") {
            push("about  skills  projects  experience  education  achievements  contact");
        } else if (c === "date") {
            push(new Date().toString());
        } else if (c === "sudo hire me" || c === "sudo hire") {
            push("Akses diberikan. Menghubungi Hanif...", profile.email, "https://github.com/jabbarhanif");
        } else if (c === "sudo") {
            push("coba: sudo hire me");
        } else if (c === "clear" || c === "cls") {
            setLines([]);
        } else if (c === "exit" || c === "quit") {
            onClose();
        } else {
            push(`command not found: ${cmd} — ketik \`help\``);
        }
    };

    return (
        <div className="game-scrim fixed inset-0 z-[238] grid place-items-center p-3 sm:p-6">
            <div className="game-panel flex w-[min(96vw,720px)] flex-col overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between gap-3 px-4 py-3" style={{ borderBottom: "1px solid var(--game-line)" }}>
                    <span className="game-mono text-xs font-bold tracking-[0.2em]" style={{ color: "var(--game-accent-2-soft)" }}>
                        hanif@dev:~ — {profile.brand}
                    </span>
                    <button type="button" className="hud-btn" onClick={onClose} aria-label="Tutup terminal">
                        ✕ ESC
                    </button>
                </div>
                <div
                    ref={scrollRef}
                    className="term-scroll h-[min(58vh,420px)] overflow-y-auto px-4 py-3 game-mono text-[13px] leading-relaxed"
                    style={{ background: "#050b1d", color: "#d1fae5" }}
                    onClick={() => inputRef.current?.focus()}
                >
                    {lines.map((l, i) => (
                        <div key={i} className="whitespace-pre-wrap break-words">
                            {l || " "}
                        </div>
                    ))}
                </div>
                <form
                    className="flex items-center gap-2 px-4 py-3"
                    style={{ borderTop: "1px solid var(--game-line)", background: "#050b1d" }}
                    onSubmit={(e) => {
                        e.preventDefault();
                        run(value);
                        setValue("");
                    }}
                >
                    <span className="game-mono font-bold" style={{ color: "var(--game-accent-2)" }}>&gt;</span>
                    <input
                        ref={inputRef}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="ketik perintah…"
                        aria-label="Perintah terminal"
                        className="game-mono w-full bg-transparent text-[14px] outline-none"
                        style={{ color: "var(--game-text)" }}
                        autoComplete="off"
                        spellCheck="false"
                    />
                    <button type="submit" className="hud-btn" style={{ minHeight: 44 }}>
                        ENTER
                    </button>
                </form>
            </div>
        </div>
    );
}
