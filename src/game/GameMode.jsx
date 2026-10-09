import { useCallback, useEffect, useRef, useState } from "react";
import { GameEngine } from "./engine/game";
import { AREAS, QUEST_OBJECTIVES } from "./engine/world";
import { loadProgress, saveProgress } from "./storage";
import { LoadingScreen } from "./GameLoading";
import Hud, {
    CompletionModal,
    MapOverlay,
    MenuOverlay,
    QuestOverlay,
    TerminalOverlay,
} from "./ui/Overlays";
import InfoPanel from "./ui/InfoPanel";

const KONAMI = [
    "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
    "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "KeyB", "KeyA",
];
const MOVE_CODES = new Set([
    "KeyW", "KeyA", "KeyS", "KeyD",
    "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
]);

export default function GameMode({ onExit }) {
    const canvasRef = useRef(null);
    const engineRef = useRef(null);
    const interactRef = useRef(() => {});
    const toastTimer = useRef(null);
    const konamiIdx = useRef(0);

    const [phase, setPhase] = useState("loading");
    const [state, setState] = useState({ nearby: null, area: null, x: 0, y: 0 });
    const [panel, setPanel] = useState(null);
    const [overlay, setOverlay] = useState(null);
    const [showDone, setShowDone] = useState(false);
    const [toast, setToast] = useState(null);
    const [touch, setTouch] = useState(false);
    const [progress, setProgress] = useState(loadProgress);

    const reduceMotion =
        progress.reduceMotion === null || progress.reduceMotion === undefined
            ? typeof window !== "undefined" &&
              window.matchMedia("(prefers-reduced-motion: reduce)").matches
            : !!progress.reduceMotion;

    const showToast = useCallback((msg) => {
        setToast(msg);
        if (toastTimer.current) clearTimeout(toastTimer.current);
        toastTimer.current = setTimeout(() => setToast(null), 3200);
    }, []);

    useEffect(() => () => {
        if (toastTimer.current) clearTimeout(toastTimer.current);
    }, []);

    /* ------------------------------------------------------- init engine */
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        let engine = null;
        try {
            engine = new GameEngine(canvas, {
                onState: (s) => {
                    if (s && typeof s === "object") setState(s);
                },
                onInteract: (obj) => {
                    try { interactRef.current(obj); } catch (err) { console.error("interact error", err); }
                },
                reduceMotion,
            });
        } catch (err) {
            console.error("Gagal init game engine", err);
            return;
        }
        engineRef.current = engine;
        engine.resize();
        engine.start();

        // cegah kanvas mati total saat context lost (mis. tab ponsel)
        const onLost = (e) => { try { e.preventDefault(); } catch { /* abaikan */ } };
        const onRestored = () => { try { engine.resize(); } catch { /* abaikan */ } };
        canvas.addEventListener("contextlost", onLost);
        canvas.addEventListener("contextrestored", onRestored);
        const onVis = () => {
            try {
                if (document.hidden) engine.setPaused(true);
                else engine.setPaused(false);
            } catch { /* abaikan */ }
        };
        document.addEventListener("visibilitychange", onVis);

        // resize saat rotasi / keyboard ponsel / visual viewport berubah
        const onVp = () => { try { engine.resize(); } catch { /* abaikan */ } };
        window.addEventListener("orientationchange", onVp);
        window.visualViewport?.addEventListener?.("resize", onVp);

        return () => {
            canvas.removeEventListener("contextlost", onLost);
            canvas.removeEventListener("contextrestored", onRestored);
            document.removeEventListener("visibilitychange", onVis);
            window.removeEventListener("orientationchange", onVp);
            window.visualViewport?.removeEventListener?.("resize", onVp);
            engine.destroy();
            engineRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (engineRef.current) engineRef.current.reduceMotion = reduceMotion;
    }, [reduceMotion]);

    /* -------------------------------------------------- touch detection */
    useEffect(() => {
        const mq = window.matchMedia("(pointer: coarse)");
        const hasTouch = () =>
            mq.matches ||
            (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0) ||
            ("ontouchstart" in window);
        const update = () => setTouch(hasTouch());
        update();
        if (mq.addEventListener) mq.addEventListener("change", update);
        else mq.addListener?.(update);
        window.addEventListener("touchstart", update, { passive: true, once: true });
        return () => {
            if (mq.removeEventListener) mq.removeEventListener("change", update);
            else mq.removeListener?.(update);
            window.removeEventListener("touchstart", update);
        };
    }, []);

    /* ------------------------------------------------------ scroll lock */
    useEffect(() => {
        const prevBody = document.body.style.overflow;
        const prevHtml = document.documentElement.style.overflow;
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = prevBody;
            document.documentElement.style.overflow = prevHtml;
        };
    }, []);

    /* ------------------------------------------------------------ quest */
    const mark = useCallback((id) => {
        if (!id) return;
        setProgress((prev) => {
            if (prev.discovered.includes(id)) return prev;
            const next = { ...prev, discovered: [...prev.discovered, id] };
            saveProgress(next);
            return next;
        });
    }, []);

    useEffect(() => {
        const area = AREAS.find((a) => a.id === state.area);
        if (area?.quest) mark(area.quest);
    }, [state.area, mark]);

    useEffect(() => {
        const total = QUEST_OBJECTIVES.length;
        if (progress.discovered.length >= total && !progress.completed) {
            const next = { ...progress, completed: true };
            setProgress(next);
            saveProgress(next);
            setShowDone(true);
        }
    }, [progress]);

    /* ------------------------------------------------------- interaksi */
    interactRef.current = (obj) => {
        if (!obj || typeof obj !== "object") return;
        if (phase !== "play" || panel || overlay) return;
        const type = obj.payload?.type ?? (obj.kind === "npc" ? "npc" : null);

        if (type === "terminal") {
            mark(obj.quest);
            setOverlay("terminal");
            return;
        }
        if (type === "easter") {
            mark(obj.quest);
            setOverlay("terminal");
            const next = { ...progress, easter: true };
            setProgress(next);
            saveProgress(next);
            showToast("🏆 Easter egg ditemukan: terminal tersembunyi.");
            return;
        }
        mark(obj.quest);
        setPanel(obj);
    };

    const travel = useCallback(
        (areaId) => {
            engineRef.current?.travelTo(areaId);
            setPanel(null);
            setOverlay(null);
            const a = AREAS.find((v) => v.id === areaId);
            showToast(`⚡ TELEPORT → ${a ? a.label : areaId}`);
        },
        [showToast]
    );

    const openAbout = useCallback(() => {
        const about = engineRef.current?.world.objects.find((o) => o.id === "about");
        if (about) {
            setOverlay(null);
            setPanel(about);
            mark("about");
        }
    }, [mark]);

    const closeAll = useCallback(() => {
        setPanel(null);
        setOverlay(null);
        setShowDone(false);
    }, []);

    /* ---------------------------------------------------------- keyboard */
    useEffect(() => {
        const onKeyDown = (e) => {
            const el = e.target;
            const typing =
                el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable);

            if (typing) {
                if (e.code === "Escape") closeAll();
                return;
            }

            if (
                ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)
            ) {
                e.preventDefault();
            }

            // konami code (bonus, tidak mengganggu)
            if (e.code === KONAMI[konamiIdx.current]) {
                konamiIdx.current += 1;
                if (konamiIdx.current === KONAMI.length) {
                    konamiIdx.current = 0;
                    showToast("🏆 Konami Code accepted. youfoundit.exe");
                }
            } else {
                konamiIdx.current = e.code === KONAMI[0] ? 1 : 0;
            }

            const blocked = phase !== "play" || !!panel || !!overlay || showDone;

            if (e.code === "Escape") {
                e.preventDefault();
                if (blocked) closeAll();
                else setOverlay("menu");
                return;
            }
            if (blocked) return;

            if (e.code === "KeyM") return setOverlay("map");
            if (e.code === "KeyQ") return setOverlay("quest");
            if (e.code === "KeyT") return setOverlay("terminal");
            if (e.code === "KeyE") return void engineRef.current?.interact();

            if (MOVE_CODES.has(e.code)) engineRef.current?.setKey(e.code, true);
        };

        const onKeyUp = (e) => engineRef.current?.setKey(e.code, false);
        const onBlur = () => engineRef.current?.clearInput();

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);
        window.addEventListener("blur", onBlur);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
            window.removeEventListener("blur", onBlur);
        };
    }, [phase, panel, overlay, showDone, closeAll, showToast]);

    /* ------------------------------------------------------------- pause */
    useEffect(() => {
        const engine = engineRef.current;
        if (!engine) return;
        engine.setPaused(phase !== "play" || !!panel || !!overlay || showDone);
    }, [phase, panel, overlay, showDone]);

    const total = Array.isArray(QUEST_OBJECTIVES) && QUEST_OBJECTIVES.length ? QUEST_OBJECTIVES.length : 8;
    const found = Array.isArray(progress?.discovered) ? progress.discovered.length : 0;
    const pct = Math.max(0, Math.min(100, Math.round((found / total) * 100)));

    const toggleReduce = () => {
        const next = { ...progress, reduceMotion: !reduceMotion };
        setProgress(next);
        saveProgress(next);
    };

    return (
        <div className="game-root" role="application" aria-label="Game portfolio mode">
            <canvas ref={canvasRef} className="game-canvas" aria-hidden="true" />

            {phase === "play" && (
                <Hud
                    state={state}
                    discovered={progress.discovered}
                    pct={pct}
                    touch={touch}
                    toast={toast}
                    onMap={() => setOverlay("map")}
                    onQuest={() => setOverlay("quest")}
                    onMenu={() => setOverlay("menu")}
                    onExit={onExit}
                    onInteract={() => { try { engineRef.current?.interact(); } catch { /* abaikan */ } }}
                    onJoy={(v) => {
                        try {
                            engineRef.current?.setJoystick({ x: Number(v?.x) || 0, y: Number(v?.y) || 0 });
                        } catch { /* abaikan */ }
                    }}
                />
            )}

            <InfoPanel
                panel={panel}
                onClose={() => setPanel(null)}
                onTravel={travel}
                onAbout={openAbout}
            />

            {overlay === "map" && (
                <MapOverlay x={state.x} y={state.y} onTravel={travel} onClose={() => setOverlay(null)} />
            )}

            {overlay === "quest" && (
                <QuestOverlay
                    discovered={progress.discovered}
                    pct={pct}
                    onClose={() => setOverlay(null)}
                    onContact={() => travel("contact")}
                    onExit={onExit}
                    onTravel={travel}
                />
            )}

            {overlay === "menu" && (
                <MenuOverlay
                    onClose={() => setOverlay(null)}
                    onMap={() => setOverlay("map")}
                    onQuest={() => setOverlay("quest")}
                    onTerminal={() => setOverlay("terminal")}
                    onExit={onExit}
                    reduce={reduceMotion}
                    onToggleReduce={toggleReduce}
                />
            )}

            {overlay === "terminal" && <TerminalOverlay onClose={() => setOverlay(null)} />}

            {showDone && (
                <CompletionModal
                    onClose={() => setShowDone(false)}
                    onContact={() => {
                        setShowDone(false);
                        travel("contact");
                    }}
                    onExit={onExit}
                />
            )}

            {phase === "loading" && (
                <LoadingScreen
                    onEnter={() => {
                        setPhase("play");
                    }}
                />
            )}
        </div>
    );
}
