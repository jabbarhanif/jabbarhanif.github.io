import { about, projectsUsing, profile } from "../../data/portfolio";
import RichText from "../../components/RichText";

const KIND_LABEL = {
    about: "ABOUT",
    skill: "SKILL TERMINAL",
    project: "PROJECT",
    experience: "EXPERIENCE",
    education: "EDUCATION",
    achievement: "ACHIEVEMENT",
    contact: "COMMUNICATION",
    sign: "WELCOME",
    npc: "NPC",
    easter: "HIDDEN TERMINAL",
    terminal: "TERMINAL",
};

const Chip = ({ children }) => (
    <span
        className="text-[12px] font-semibold rounded-full px-2.5 py-1"
        style={{ border: "1px solid var(--game-line)", background: "rgba(234,240,255,0.08)", color: "var(--game-text)" }}
    >
        {children}
    </span>
);

const Btn = ({ children, href, onClick, primary }) => {
    const style = primary
        ? { background: "linear-gradient(135deg,#2563eb,#38bdf8)", color: "#fff", border: "1px solid rgba(0,0,0,0.15)", minHeight: 44 }
        : { background: "rgba(234,240,255,0.08)", color: "var(--game-text)", border: "1px solid var(--game-line)", minHeight: 44 };
    const cls = "inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-2.5 text-[13px] font-bold tracking-wide transition";
    if (href) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>
                {children}
            </a>
        );
    }
    return (
        <button type="button" onClick={onClick} className={cls} style={style}>
            {children}
        </button>
    );
};

export default function InfoPanel({ panel, onClose, onTravel, onAbout }) {
    if (!panel || typeof panel !== "object") return null;
    const p = panel.payload && typeof panel.payload === "object" ? panel.payload : {};
    const kind = p.type || (panel.kind === "npc" ? "npc" : null);
    const accent = panel.accent || "#818cf8";

    let body = null;

    if (kind === "about") {
        body = (
            <>
                <h2 className="text-xl font-bold" style={{ color: "var(--game-text)" }}>{profile.name}</h2>
                <p className="text-sm font-bold" style={{ color: "var(--game-accent-soft)" }}>
                    {profile.title} · {profile.location}
                </p>
                <div className="mt-4 space-y-3 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                    {about.paragraphs.map((t, i) => (
                        <RichText key={i} text={t} />
                    ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                    <Btn primary onClick={() => onTravel("projects")}>
                        PROJECT CITY →
                    </Btn>
                    <Btn onClick={onClose}>TUTUP</Btn>
                </div>
            </>
        );
    } else if (kind === "skill") {
        const s = p.skill;
        if (!s) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data skill tidak tersedia.</p>;
        } else {
            const used = projectsUsing(s);
            body = (
                <>
                    <h2 className="text-xl font-bold" style={{ color: "var(--game-text)" }}>{s.name}</h2>
                    <p className="text-sm font-semibold" style={{ color: "var(--game-muted)" }}>{s.group}</p>
                    <div className="mt-4 rounded-xl p-3 text-sm" style={{ background: "rgba(234,240,255,0.07)", border: "1px solid var(--game-line)", color: "var(--game-muted)" }}>
                        {used.length > 0 ? (
                            <>
                                <p className="mb-2 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--game-faint)" }}>
                                    Digunakan pada {used.length} project:
                                </p>
                                <ul className="space-y-1.5">
                                    {used.map((u) => (
                                        <li key={u.title + u.bio} className="flex gap-2">
                                            <span style={{ color: accent }} aria-hidden="true">›</span>
                                            <span>
                                                {u.title}{" "}
                                                <span style={{ color: "var(--game-faint)" }}>— {u.bio}</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <p>
                                Bagian dari daftar teknologi pada profil {profile.brand}.
                            </p>
                        )}
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <Btn onClick={() => onTravel("projects")}>LIHAT PROJECT →</Btn>
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "project") {
        const pr = p.project;
        if (!pr) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data project tidak tersedia.</p>;
        } else {
            const link = pr.href || (pr.preview?.type !== "image" ? pr.preview?.src : "");
            body = (
                <>
                    <div className="flex items-start justify-between gap-3">
                        <h2 className="text-lg font-bold leading-snug" style={{ color: "var(--game-text)" }}>{pr.title}</h2>
                        <span className="shrink-0 text-[11px] font-bold rounded-full px-2 py-1" style={{ border: "1px solid var(--game-line)", color: "var(--game-muted)" }}>
                            {pr.tgl}
                        </span>
                    </div>
                    <p className="mt-1 text-sm font-bold" style={{ color: "var(--game-accent-soft)" }}>
                        {pr.bio}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {(pr.tech || []).map((t) => (
                            <Chip key={t}>{t}</Chip>
                        ))}
                    </div>

                    {pr.preview?.type === "image" && (
                        <img
                            src={pr.preview.src}
                            alt={pr.title}
                            loading="lazy"
                            className="mt-4 w-full rounded-xl object-cover max-h-44"
                            style={{ border: "1px solid var(--game-line)" }}
                        />
                    )}

                    <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>{pr.desc}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {link && (
                            <Btn primary href={link}>
                                {pr.preview?.type === "youtube" ? "▶ LIHAT VIDEO" : "BUKA PROJECT ↗"}
                            </Btn>
                        )}
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "experience") {
        const e = p.experience;
        if (!e) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data experience tidak tersedia.</p>;
        } else {
            body = (
                <>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
                        {e.period}
                    </p>
                    <h2 className="mt-1 text-lg font-bold leading-snug" style={{ color: "var(--game-text)" }}>{e.role}</h2>
                    <p className="text-sm font-semibold" style={{ color: "var(--game-muted)" }}>{e.company}</p>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                        {(e.description || []).map((d, i) => (
                            <li key={i} className="flex gap-2">
                                <span style={{ color: accent }} aria-hidden="true">▪</span>
                                <span>{d}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <Btn onClick={() => onTravel("education")}>EDUCATION ZONE →</Btn>
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "education") {
        const ed = p.education;
        if (!ed) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data education tidak tersedia.</p>;
        } else {
            body = (
                <>
                    <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
                        {ed.period}
                    </p>
                    <h2 className="mt-1 text-lg font-bold" style={{ color: "var(--game-text)" }}>{ed.institution}</h2>
                    <p className="text-sm font-bold" style={{ color: "var(--game-muted)" }}>{ed.title}</p>
                    <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>{ed.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "achievement") {
        const a = p.achievement;
        if (!a) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data achievement tidak tersedia.</p>;
        } else {
            body = (
                <>
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider rounded-full px-2 py-1" style={{ border: "1px solid var(--game-line)", color: "var(--game-muted)" }}>
                            {a.kind}
                        </span>
                        <span className="text-xs font-semibold" style={{ color: "var(--game-faint)" }}>{a.period}</span>
                    </div>
                    <h2 className="mt-2 text-lg font-bold" style={{ color: "var(--game-text)" }}>{a.title}</h2>
                    <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>{a.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                        {a.href && (
                            <Btn primary href={a.href}>
                                BUKA ↗
                            </Btn>
                        )}
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "contact") {
        const c = p.contact;
        if (!c) {
            body = <p className="text-sm" style={{ color: "var(--game-muted)" }}>Data kontak tidak tersedia.</p>;
        } else {
            body = (
                <>
                    <h2 className="text-lg font-bold" style={{ color: "var(--game-text)" }}>{c.label}</h2>
                    <p className="game-mono mt-1 text-[15px] font-bold" style={{ color: accent }}>
                        {c.value}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Btn primary href={c.href}>
                            HUBUNGI SEKARANG ↗
                        </Btn>
                        <Btn onClick={() => onAbout()}>KEMBALI KE ABOUT</Btn>
                        <Btn onClick={onClose}>TUTUP</Btn>
                    </div>
                </>
            );
        }
    } else if (kind === "sign") {
        body = (
            <>
                <h2 className="text-lg font-bold" style={{ color: "var(--game-text)" }}>{p.title}</h2>
                <p className="text-sm font-bold" style={{ color: accent }}>
                    {p.subtitle}
                </p>
                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed" style={{ color: "var(--game-muted)" }}>
                    {(p.lines || []).map((l, i) => (
                        <li key={i}>— {l}</li>
                    ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                    <Btn primary onClick={() => onTravel("skills")}>
                        MULAI DARI SKILL LAB →
                    </Btn>
                    <Btn onClick={onClose}>TUTUP</Btn>
                </div>
            </>
        );
    } else if (kind === "npc") {
        const npc = panel;
        body = (
            <>
                <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl text-xl"
                        style={{ background: "rgba(52,211,153,0.16)", border: "1px solid rgba(52,211,153,0.45)" }}
                        aria-hidden="true">
                        🤖
                    </span>
                    <div>
                        <h2 className="text-lg font-bold" style={{ color: "var(--game-text)" }}>{npc.name || "Bot"}</h2>
                        <p className="text-xs font-semibold" style={{ color: "var(--game-faint)" }}>NPC · Hanif's Digital World</p>
                    </div>
                </div>
                <div className="mt-4 space-y-2 game-mono text-[14px] leading-relaxed" style={{ color: "#d1fae5" }}>
                    {(npc.lines || ["Halo! Jelajahi dunia ini untuk mengenal Hanif."]).map((l, i) => (
                        <p key={i}>
                            <span style={{ color: "var(--game-accent-2)" }}>›</span> {l}
                        </p>
                    ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                    {(npc.options || []).map((o) =>
                        o.type === "travel" ? (
                            <Btn key={o.label} primary onClick={() => onTravel(o.to)}>
                                {o.label} →
                            </Btn>
                        ) : (
                            <Btn key={o.label} onClick={() => onAbout()}>
                                {o.label}
                            </Btn>
                        )
                    )}
                    <Btn onClick={onClose}>TUTUP</Btn>
                </div>
            </>
        );
    } else {
        body = (
            <>
                <h2 className="text-lg font-bold" style={{ color: "var(--game-text)" }}>Info</h2>
                <p className="mt-2 text-[15px]" style={{ color: "var(--game-muted)" }}>
                    Objek ini belum punya detail. Coba jelajahi area lain — semua info juga ada di mode normal.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                    <Btn onClick={onClose}>TUTUP</Btn>
                </div>
            </>
        );
    }

    return (
        <div
            className="game-scrim fixed inset-0 z-[230] flex items-end justify-center p-3 sm:items-center sm:p-6"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Panel informasi"
        >
            <div
                className="game-panel w-full max-w-lg rounded-2xl p-5 sm:p-6"
                style={{ maxHeight: "86vh", overflowY: "auto", WebkitOverflowScrolling: "touch" }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="mb-4 flex items-center justify-between gap-4">
                    <span
                        className="game-mono text-[12px] font-bold tracking-[0.28em]"
                        style={{ color: accent }}
                    >
                        {KIND_LABEL[kind] || "INFO"}
                    </span>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup panel"
                        className="hud-btn !px-3 !py-2"
                        style={{ minHeight: 44 }}
                    >
                        ✕ ESC
                    </button>
                </div>
                {body}
            </div>
        </div>
    );
}
