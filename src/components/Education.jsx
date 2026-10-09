import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";

export default function Education() {
    return (
        <section id="education" className="py-12 sm:py-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--app-text)" }}>
                    <span className="t-accent">Education</span> Zone
                </h2>
                <p className="mt-2 text-[15px]" style={{ color: "var(--app-muted)" }}>Pendidikan & jejak akademik — {education.length} riwayat.</p>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
                {education.map((e, i) => (
                    <motion.article
                        key={e.id}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: i * 0.08 }}
                        viewport={{ once: true }}
                        className="relative rounded-2xl p-5 t-card"
                    >
                        <div className="flex items-center gap-3">
                            <span
                                className="grid h-10 w-10 place-items-center rounded-xl"
                                style={{ background: "var(--app-accent-soft)", border: "1px solid var(--app-line)", color: "var(--app-accent)" }}
                            >
                                <GraduationCap className="h-5 w-5" />
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--app-muted)" }}>
                                {e.period}
                            </span>
                        </div>
                        <h3 className="mt-4 font-bold" style={{ color: "var(--app-text)" }}>{e.institution}</h3>
                        <p className="text-sm font-bold t-accent">{e.title}</p>
                        <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--app-muted)" }}>{e.desc}</p>
                    </motion.article>
                ))}
            </div>
        </section>
    );
}
