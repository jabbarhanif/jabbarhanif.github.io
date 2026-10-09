import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { socials as socialLinks, profile } from "../data/portfolio";

const SOCIAL_ICONS = {
    github: <FaGithub />,
    linkedin: <FaLinkedin />,
    twitter: <FaTwitter />,
    whatsapp: <FaWhatsapp style={{ color: "#16a34a" }} />,
};

export default function Footer() {
    const year = new Date().getFullYear();

    const socials = socialLinks.map((s) => ({ name: s.label, href: s.href, icon: SOCIAL_ICONS[s.id] || <FaGithub /> }));

    return (
        <div className="relative">
            {["🐧"].map((char, i) => (
                <motion.div
                    key={i}
                    className="absolute -top-10 left-0 text-3xl select-none"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100vw" }}
                    transition={{
                        duration: 10 + i * 2,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "linear",
                        delay: i * 1,
                    }}
                >
                    {char}
                </motion.div>
            ))}
            <motion.div
                className="absolute -top-10 left-0 text-3xl select-none"
                initial={{ x: "100vw" }}
                animate={{
                    x: "-100%",
                    y: [0, -20, 20, -10, 0],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
            >
                👾
            </motion.div>

            <footer className="relative mt-20" style={{ borderTop: "1px solid var(--app-line)", background: "var(--app-surface)" }}>
                <div className="max-w-6xl mx-auto px-6 py-12 text-center text-sm">
                    <div className="flex justify-center gap-3 mb-6">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-11 h-11 rounded-full transition hover:-translate-y-0.5 text-xl"
                                style={{ border: "1px solid var(--app-line)", background: "var(--app-surface-2)", color: "var(--app-text)" }}
                                aria-label={s.name}
                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>

                    <div className="h-px w-24 mx-auto mb-6" style={{ background: "var(--app-line)" }} />

                    <p style={{ color: "var(--app-muted)" }}>
                        © {year} <span className="font-bold" style={{ color: "var(--app-text)" }}>{profile.name}</span>
                    </p>
                    <p className="mt-2" style={{ color: "var(--app-muted)" }}>
                        Built with{" "}
                        <span className="t-gradient-text font-semibold">
                            React, Tailwind CSS & Three.js
                        </span>
                    </p>
                </div>
            </footer>
        </div>
    );
}
