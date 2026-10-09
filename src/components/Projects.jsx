// Projects.jsx
import { useMemo, useState } from "react";
import { projects, toEmbedUrl } from "../data/portfolio";

export default function Projects() {
    const [query, setQuery] = useState("");
    const [active, setActive] = useState("All");
    const [expanded, setExpanded] = useState(null);

    const allTech = useMemo(() => {
        const set = new Set();
        projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
        return ["All", ...Array.from(set)];
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return projects.filter((p) => {
            const byTech = active === "All" || p.tech.includes(active);
            const byText =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.desc.toLowerCase().includes(q) ||
                p.tech.join(" ").toLowerCase().includes(q);
            return byTech && byText;
        });
    }, [query, active]);

    return (
        <div className="py-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight" style={{ color: "var(--app-text)" }}>Projects</h2>
                    <p className="mt-1 text-[15px] font-medium" style={{ color: "var(--app-muted)" }}>
                        {filtered.length} dari {projects.length} project ditemukan{active !== "All" ? ` · filter: ${active}` : ""}
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter teknologi">
                        {allTech.map((t) => (
                            <button
                                key={t}
                                onClick={() => setActive(t)}
                                className="rounded-full px-3 py-1.5 text-sm font-semibold transition"
                                style={active === t
                                    ? { background: "var(--app-accent-bg)", color: "#fff", border: "1px solid transparent", minHeight: 36 }
                                    : { background: "var(--app-surface)", color: "var(--app-text)", border: "1px solid var(--app-line)", minHeight: 36 }}
                                aria-pressed={active === t}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    <div className="w-full sm:w-auto">
                        <input
                            type="search"
                            placeholder="Cari judul / teknologi…"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="t-input sm:min-w-[14rem]"
                            aria-label="Cari project"
                        />
                    </div>
                </div>
            </div>

            <div className="grid xs:grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((p, i) => (
                    <div
                        key={i}
                        className="relative rounded-2xl overflow-hidden t-card transition hover:-translate-y-0.5"
                    >
                        <div className="aspect-[4/3] overflow-hidden" style={{ background: "#050b1d" }}>
                            {p.preview.type === "image" ? (
                                <img
                                    src={p.preview.src}
                                    alt={p.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : p.preview.type === "youtube" ? (
                                expanded === i ? (
                                    <iframe
                                        src={toEmbedUrl(p.preview.src)}
                                        title={p.title}
                                        className="h-full w-full"
                                        tabIndex="-1"
                                        loading="lazy"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                ) : (
                                    <div className="h-full w-full flex flex-col items-center justify-center text-sm space-y-2 p-4 text-center" style={{ color: "#eaf0ff" }}>
                                        <span>🌐 Preview tersedia</span>
                                        <button
                                            onClick={() => setExpanded(i)}
                                            className="px-3 py-2 rounded-lg text-xs font-bold"
                                            style={{ background: "rgba(234,240,255,0.14)", color: "#fff", minHeight: 36 }}
                                        >
                                            Lihat Preview
                                        </button>
                                    </div>

                                )
                            ) : p.preview.type === "website" ? (
                                expanded === i ? (
                                    <iframe
                                        src={p.preview.src}
                                        title={p.title}
                                        className="h-full w-full"
                                        tabIndex="-1"
                                        loading="lazy"
                                        sandbox="allow-same-origin allow-scripts allow-popups"
                                    />
                                ) : (
                                    <div className="h-full w-full flex flex-col items-center justify-center text-sm space-y-2 p-4 text-center" style={{ color: "#eaf0ff" }}>
                                        <span>🔒 Website Preview belum ditampilkan</span>
                                        <button
                                            onClick={() => setExpanded(i)}
                                            className="px-3 py-2 rounded-lg text-xs font-bold"
                                            style={{ background: "rgba(234,240,255,0.14)", color: "#fff", minHeight: 36 }}
                                        >
                                            Lihat Preview
                                        </button>
                                    </div>

                                )
                            ) : (
                                <div className="h-full w-full grid place-items-center text-sm" style={{ color: "var(--app-muted)" }}>
                                    No Preview
                                </div>
                            )}
                        </div>

                        <div className="p-5">
                            <h3 className="text-lg font-bold t-accent">{p.title}</h3>

                            <p className="mt-2 text-sm leading-relaxed line-clamp-2" style={{ color: "var(--app-muted)" }}>
                                {p.bio}
                            </p>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                <li className="t-chip text-xs">
                                    {p.tgl}
                                </li>
                            </ul>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {p.tech.map((t) => (
                                    <li key={t} className="t-chip text-xs">
                                        {t}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-5 flex items-center justify-between">
                                <button
                                    onClick={() =>
                                        setExpanded(expanded === i ? null : i)
                                    }
                                    className="text-sm font-bold underline underline-offset-4 t-accent"
                                    style={{ minHeight: 36 }}
                                    aria-expanded={expanded === i}
                                >
                                    {expanded === i ? "Tutup" : "Detail"}
                                </button>
                                {p.href === "" ? (
                                    <p></p>
                                ) : (
                                    <a
                                        href={p.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-sm font-bold"
                                        style={{ color: "var(--app-text)" }}
                                    >
                                        Lihat
                                        <svg width="16" height="16" viewBox="0 0 24 24">
                                            <path
                                                d="M7 17L17 7M17 7H9M17 7v8"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                fill="none"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </a>
                                )}

                            </div>

                            {expanded === i && (
                                <div className="mt-4 text-sm leading-relaxed pt-3 animate-slideDown" style={{ color: "var(--app-muted)", borderTop: "1px solid var(--app-line)" }}>
                                    {p.desc}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="mt-10 rounded-2xl border border-dashed p-8 text-center text-[15px] font-medium" style={{ borderColor: "var(--app-line)", color: "var(--app-muted)" }}>
                    Tidak ada project yang cocok dengan filter/kata kunci. Coba kata lain atau pilih “All”.
                </div>
            )}
        </div>
    );
}
