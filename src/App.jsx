// App.jsx
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Achievements from "./components/Achievements";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ScrollToTopButton from "./components/ScrollToTopButton";
import GameLoading from "./game/GameLoading";
import { useTheme } from "./hooks/useTheme";

const Projects = lazy(() => import("./components/Projects"));
const GameMode = lazy(() => import("./game/GameMode"));

function SectionContainer({ id, children }) {
  return (
    <section id={id} className="scroll-mt-16 sm:scroll-mt-20">
      <div className="mx-auto w-full max-w-screen-2xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export default function App() {
  const [mode, setMode] = useState("normal"); // "normal" | "game"
  const [glitch, setGlitch] = useState(false);
  const normalScroll = useRef(0);
  const { theme, setTheme } = useTheme();

  const blurActive = () => {
    try {
      const el = document.activeElement;
      if (el && el instanceof HTMLElement && typeof el.blur === "function") el.blur();
    } catch { /* abaikan */ }
  };

  const enterGame = () => {
    blurActive();
    normalScroll.current = window.scrollY;
    setGlitch(true);
    setMode("game");
    window.setTimeout(() => setGlitch(false), 750);
  };

  const exitGame = () => {
    blurActive();
    setMode("normal");
    requestAnimationFrame(() => {
      window.scrollTo(0, normalScroll.current);
    });
  };

  // cegah browser auto restore scroll posisi
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0); // selalu ke atas saat pertama render
  }, []);

  // smooth scroll saat klik anchor link (#about, #contact, dll)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", a.getAttribute("href"));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // kalau ada hash di URL (#about, #contact), scroll ke sana
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // pastikan fokus tidak tertinggal di konten yang disembunyikan (aria-hidden warning)
  useEffect(() => {
    if (mode === "game") blurActive();
  }, [mode]);

  return (
    <>
      {mode === "normal" && (
        <div className="app-shell min-h-screen overflow-x-hidden antialiased">
          <Header onEnterGame={enterGame} theme={theme} setTheme={setTheme} />
          <main id="main" className="relative">
            <Hero onPlay={enterGame} />

            <SectionContainer id="profil">
              <About />
            </SectionContainer>

            <SectionContainer id="skills">
              <Skills />
            </SectionContainer>

            <SectionContainer id="contact">
              <Contact />
            </SectionContainer>

            <SectionContainer id="projects">
              <Suspense
                fallback={
                  <div className="py-16">
                    <div className="h-8 w-40 rounded animate-pulse mb-6" style={{ background: "var(--app-line)" }} />
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="rounded-2xl overflow-hidden t-card">
                          <div className="aspect-[4/3] animate-pulse" style={{ background: "var(--app-line)" }} />
                          <div className="p-4 space-y-2">
                            <div className="h-4 w-2/3 rounded" style={{ background: "var(--app-line)" }} />
                            <div className="h-4 w-1/2 rounded" style={{ background: "var(--app-line)" }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                }
              >
                <Projects />
              </Suspense>
            </SectionContainer>

            <SectionContainer id="experience">
              <Experience />
            </SectionContainer>

            <SectionContainer id="education">
              <Education />
            </SectionContainer>

            <SectionContainer id="achievement">
              <Achievements />
            </SectionContainer>
          </main>
          <Footer />
          <ScrollToTopButton />
        </div>
      )}

      {mode === "game" && (
        <Suspense fallback={<GameLoading />}>
          <GameMode onExit={exitGame} />
        </Suspense>
      )}

      {glitch && <GlitchOverlay />}
    </>
  );
}

function GlitchOverlay() {
  return (
    <div className="glitch-overlay fixed inset-0 z-[300] pointer-events-none animate-[glitchOut_0.75s_ease-in_forwards]">
      <div className="absolute inset-0 bg-black/70" />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <div className="font-mono text-center">
          <p className="text-xl sm:text-3xl font-bold text-white glitch-text">NORMAL WEBSITE</p>
          <p className="mt-2 text-xs sm:text-sm tracking-[0.35em]" style={{ color: "#93c5fd" }}>
            INITIALIZING HANIF.DEV
          </p>
        </div>
      </div>
    </div>
  );
}
