import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { achievements } from "../data/portfolio";

export default function Achievements() {
    return (
        <section id="achievement" className="py-12 sm:py-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--app-text)" }}>
                    <span className="t-accent">Achievement</span> Gallery
                </h2>
                <p className="mt-2 text-[15px]" style={{ color: "var(--app-muted)" }}>Klien, produk live, dan karya yang dipublikasikan — {achievements.length} pencapaian.</p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {achievements.map((a, i) => {
                    const inner = (
                        <>
                            <div className="flex items-start justify-between gap-3">
                                <span
                                    className="grid h-9 w-9 place-items-center rounded-lg"
                                    style={{ background: "rgba(22,163,74,0.14)", border: "1px solid var(--app-line)", color: "var(--app-accent-2)" }}
                                >
                                    <Award className="h-4 w-4" />
                                </span>
                                <span
                                    className="text-[11px] font-bold uppercase tracking-wider rounded-full px-2 py-1"
                                    style={{ background: "var(--app-surface-2)", border: "1px solid var(--app-line)", color: "var(--app-muted)" }}
                                >
                                    {a.kind}
                                </span>
                            </div>
                            <h3 className="mt-4 font-bold" style={{ color: "var(--app-text)" }}>{a.title}</h3>
                            <p className="text-xs font-semibold" style={{ color: "var(--app-muted)" }}>{a.period}</p>
                            <p className="mt-2 text-sm leading-relaxed line-clamp-3" style={{ color: "var(--app-muted)" }}>{a.desc}</p>
                        </>
                    );

                    return a.href ? (
                        <motion.a
                            key={a.id}
                            href={a.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                            viewport={{ once: true }}
                            className="block rounded-2xl p-5 t-card transition hover:-translate-y-0.5"
                        >
                            {inner}
                        </motion.a>
                    ) : (
                        <motion.article
                            key={a.id}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
                            viewport={{ once: true }}
                            className="rounded-2xl p-5 t-card"
                        >
                            {inner}
                        </motion.article>
                    );
                })}
            </div>
        </section>
    );
}
