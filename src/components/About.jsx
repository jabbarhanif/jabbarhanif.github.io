// About.jsx
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { about, profile } from "../data/portfolio";
import RichText from "./RichText";
const Scene3D = lazy(() => import("./Scene3D"));

const DEFAULT_VIEW = { root: null, rootMargin: "0px", threshold: 0.25 };

function useInView(options = DEFAULT_VIEW) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);
    const { root, rootMargin, threshold } = options;
    useEffect(() => {
        if (!ref.current) return;
        const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
            root,
            rootMargin,
            threshold,
        });
        io.observe(ref.current);
        return () => io.disconnect();
    }, [root, rootMargin, threshold]);
    return { ref, inView };
}

function CanvasSkeleton() {
    return (
        <div className="relative rounded-2xl overflow-hidden t-card">
            <div className="aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto lg:h-full w-full" />
            <div className="absolute inset-0 animate-pulse" style={{ background: "var(--app-line)", opacity: 0.4 }} />
            <div className="absolute bottom-3 right-3 text-xs t-muted">Loading 3D…</div>
        </div>
    );
}

export default function About() {
    const { ref: viewRef, inView } = useInView();
    const dpr = useMemo(() => {
        if (typeof window === "undefined") return 1;
        const raw = window.devicePixelRatio || 1;
        return Math.min(2, Math.max(1, raw));
    }, []);

    return (
        <div className="py-8 sm:py-20">
            <div className="grid lg:grid-cols-2 gap-y-12 gap-x-10 items-start lg:items-stretch">
                {/* Teks */}
                <div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--app-text)" }}>{about.heading}</h2>
                    <div className="mt-4 text-[15px] sm:text-base leading-relaxed space-y-4" style={{ color: "var(--app-muted)" }}>
                        {about.paragraphs.map((p, i) => (
                            <RichText key={i} text={p} />
                        ))}
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                        {about.cta.map((c, idx) => (
                            <a
                                key={c.href}
                                href={c.href}
                                className={idx === 0 ? "t-btn t-btn-primary text-sm" : "t-btn text-sm"}
                            >
                                {c.label}
                            </a>
                        ))}
                        <a
                            href={`mailto:${profile.email}`}
                            className="t-btn text-sm"
                        >
                            {profile.email}
                        </a>
                    </div>
                </div>

                {/* Kanvas 3D */}
                <div ref={viewRef} className="lg:h-full">
                    <div className="relative rounded-2xl overflow-hidden t-card lg:h-full lg:min-h-[420px] xl:min-h-[520px]">
                        <div className="aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto lg:h-full w-full">
                            <Suspense fallback={<CanvasSkeleton />}>
                                <Scene3D
                                    active={inView}
                                    dpr={dpr}
                                    className="h-full w-full select-none"
                                    photos={[
                                        "/img/face-posx.png",
                                        "/img/face-negx.png",
                                        "/img/face-posy.png",
                                        "/img/face-negy.png",
                                        "/img/face-posz.png",
                                        "/img/face-negz.png",
                                    ]}
                                />
                            </Suspense>
                        </div>

                        <div className="absolute bottom-3 left-3 text-xs sm:text-sm font-semibold t-muted">3D Preview Images — geser untuk memutar</div>
                        <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: "var(--app-glow)", opacity: 0.35, maskImage: "radial-gradient(white,transparent 65%)", WebkitMaskImage: "radial-gradient(white,transparent 65%)" }} />
                    </div>
                </div>
            </div>
        </div>
    );
}
