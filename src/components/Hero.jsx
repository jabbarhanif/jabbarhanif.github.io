import { motion } from "framer-motion";
import { profile } from "../data/portfolio";

export default function Hero({ onPlay }) {
    return (
        <section id="home" className="relative overflow-hidden">
            {/* latar: grid digital halus */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                    backgroundImage:
                        "linear-gradient(var(--app-line) 1px, transparent 1px), linear-gradient(90deg, var(--app-line) 1px, transparent 1px)",
                    backgroundSize: "56px 56px",
                    maskImage: "radial-gradient(ellipse at 50% 35%, #000 30%, transparent 78%)",
                    WebkitMaskImage: "radial-gradient(ellipse at 50% 35%, #000 30%, transparent 78%)",
                    opacity: 0.5,
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full blur-3xl"
                style={{ background: "var(--app-glow)" }}
            />

            <div className="relative mx-auto flex min-h-[72vh] w-full max-w-5xl flex-col justify-center px-4 py-16 sm:min-h-[78vh] sm:px-6 sm:py-24">
                <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="t-chip w-fit text-xs sm:text-sm"
                >
                    <span className="h-2 w-2 rounded-full" style={{ background: "#16a34a" }} aria-hidden="true" />
                    Available for work — {profile.location}
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.06 }}
                    className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl"
                    style={{ color: "var(--app-text)" }}
                >
                    {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
                    <span className="t-gradient-text">
                        {profile.name.split(" ").slice(2).join(" ")}
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.12 }}
                    className="mt-3 text-lg sm:text-2xl font-bold"
                    style={{ color: "var(--app-text)" }}
                >
                    {profile.title}
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.18 }}
                    className="mt-3 max-w-xl text-[15px] leading-relaxed sm:text-base"
                    style={{ color: "var(--app-muted)" }}
                >
                    {profile.tagline} Pilih cara menjelajahnya — baca seperti portfolio biasa,
                    atau masuk ke dunia interaktif {profile.brand}.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.24 }}
                    className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                    <a
                        href="#profil"
                        className="t-btn text-sm sm:text-base"
                    >
                        [ VIEW PORTFOLIO ]
                    </a>
                    <button
                        type="button"
                        onClick={onPlay}
                        className="t-btn t-btn-primary text-sm sm:text-base"
                    >
                        🎮 PLAY PORTFOLIO
                    </button>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.34 }}
                    className="mt-4 text-[13px] font-medium"
                    style={{ color: "var(--app-muted)" }}
                >
                    Kedua mode berisi informasi portfolio yang sama. Cocok dibaca di HP maupun laptop.
                </motion.p>
            </div>
        </section>
    );
}
