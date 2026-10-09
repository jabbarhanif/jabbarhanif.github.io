// Header.jsx
import { useEffect, useRef, useState } from "react";
import { nav, profile } from "../data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Header({ onEnterGame, theme, setTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const firstLinkRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 1024) setOpen(false);
        };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    // Lock body + ESC
    useEffect(() => {
        const prev = document.body.style.overflow;
        document.body.style.overflow = open ? "hidden" : prev || "";
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.addEventListener("keydown", onKey);
        if (open) setTimeout(() => firstLinkRef.current?.focus(), 0);
        return () => {
            document.body.style.overflow = prev || "";
            document.removeEventListener("keydown", onKey);
        };
    }, [open]);

    useEffect(() => {
        const onClick = (e) => {
            const a = e.target.closest("a[href^='#']");
            if (a) setOpen(false);
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    return (
        <>
            <div
                className="fixed inset-x-0 top-0 z-[100] not-prose transition-all duration-300"
                style={{
                    background: "var(--app-surface)",
                    borderBottom: "1px solid var(--app-line)",
                    color: "var(--app-text)",
                    boxShadow: scrolled ? "var(--app-shadow)" : "none",
                    WebkitBackdropFilter: "blur(10px)",
                    backdropFilter: "blur(10px)",
                }}
            >
                <header className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6">
                    <div className="flex h-16 sm:h-20 items-center justify-between gap-3">
                        <a
                            href="/"
                            className="group inline-flex items-center gap-3 min-w-0"
                            aria-label="Go to homepage"
                            style={{ color: "var(--app-text)" }}
                        >
                            <div
                                className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-md transition-transform group-hover:scale-105"
                                style={{ background: "linear-gradient(135deg,#1d4ed8,#38bdf8)" }}
                            >
                                <span className="text-sm font-extrabold tracking-wide">{profile.initials}</span>
                            </div>

                            <div className="text-left min-w-0">
                                <span className="block text-sm sm:text-lg font-semibold leading-tight break-words" style={{ color: "var(--app-text)" }}>
                                    {profile.name}
                                </span>
                                <span className="block text-xs sm:text-sm leading-4" style={{ color: "var(--app-muted)" }}>
                                    {profile.title}
                                </span>
                            </div>
                        </a>

                        {/* Nav desktop */}
                        <nav className="hidden lg:flex items-center gap-2" aria-label="Primary">
                            {nav.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="px-3 py-2 text-[15px] font-semibold rounded-md transition hover:underline underline-offset-4"
                                    style={{ color: "var(--app-text)" }}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="mx-2 h-6 w-px" style={{ background: "var(--app-line)" }} />
                            <ThemeToggle theme={theme} setTheme={setTheme} compact />
                            <button
                                type="button"
                                onClick={onEnterGame}
                                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition"
                                style={{ border: "1px solid var(--app-line)", background: "var(--app-surface-2)", color: "var(--app-text)", minHeight: 40 }}
                            >
                                🎮 Game Mode
                            </button>
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold shadow-sm transition hover:brightness-110"
                                style={{ background: "linear-gradient(135deg,#1d4ed8,#38bdf8)", color: "#fff", minHeight: 40 }}
                            >
                                Hire me
                                <svg width="18" height="18" viewBox="0 0 24 24" className="-mr-0.5" aria-hidden="true">
                                    <path d="M7 17L17 7M17 7H9M17 7v8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                        </nav>

                        {/* Toggle mobile */}
                        <div className="lg:hidden flex items-center gap-2">
                            <ThemeToggle theme={theme} setTheme={setTheme} compact />
                            <button
                                type="button"
                                onClick={() => setOpen((v) => !v)}
                                className="inline-flex h-12 w-12 items-center justify-center rounded-xl transition"
                                style={{ border: "2px solid var(--app-line)", background: "var(--app-surface-2)", color: "var(--app-text)" }}
                                aria-label="Toggle menu"
                                aria-expanded={open}
                                aria-controls="mobile-nav"
                            >
                                <svg
                                    className={`transition-transform ${open ? "rotate-90" : ""}`}
                                    width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"
                                >
                                    {open ? (
                                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    ) : (
                                        <path d="M3 6.5h18M3 12h18M3 17.5h18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                                    )}
                                </svg>
                            </button>
                        </div>

                    </div>
                </header>

                {/* Mobile nav */}
                <div
                    id="mobile-nav"
                    className={[
                        "lg:hidden overflow-hidden transition-[max-height] duration-300 ease-out",
                        open ? "max-h-[80vh]" : "max-h-0",
                    ].join(" ")}
                >
                    <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6 pb-4">
                        <nav
                            className="grid gap-1 rounded-xl p-2 shadow-lg"
                            style={{ background: "var(--app-surface)", border: "1px solid var(--app-line)" }}
                            aria-label="Mobile"
                        >
                            {nav.map((item, idx) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    ref={idx === 0 ? firstLinkRef : undefined}
                                    className="rounded-lg px-3 py-3.5 text-base leading-5 font-semibold"
                                    style={{ color: "var(--app-text)" }}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <button
                                type="button"
                                onClick={() => {
                                    setOpen(false);
                                    onEnterGame?.();
                                }}
                                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-base font-bold"
                                style={{ border: "1px solid var(--app-line)", background: "var(--app-surface-2)", color: "var(--app-text)", minHeight: 48 }}
                            >
                                🎮 Enter Game Mode
                            </button>
                            <a
                                href="#contact"
                                className="mt-2 inline-flex items-center justify-center rounded-xl px-4 py-3.5 text-base font-bold"
                                style={{ background: "linear-gradient(135deg,#1d4ed8,#38bdf8)", color: "#fff", minHeight: 48 }}
                            >
                                Hire me
                            </a>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Spacer */}
            <div className="h-16 sm:h-20" />
        </>
    );
}
