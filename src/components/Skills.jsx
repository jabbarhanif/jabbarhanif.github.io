import { motion } from "framer-motion";
import { skills } from "../data/portfolio";

const groups = skills.reduce((acc, s) => {
    (acc[s.group] ||= []).push(s);
    return acc;
}, {});

export default function Skills() {
    return (
        <section id="skills" className="py-12 sm:py-20">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
            >
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: "var(--app-text)" }}>
                    <span className="t-accent">Skills</span> / Technology
                </h2>
                <p className="mt-2 text-[15px]" style={{ color: "var(--app-muted)" }}>
                    Teknologi yang benar-benar dipakai pada project di bawah. Total {skills.length} skill dalam {Object.keys(groups).length} grup.
                </p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Object.entries(groups).map(([group, items], gi) => (
                        <motion.div
                            key={group}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: gi * 0.06 }}
                            viewport={{ once: true }}
                            className="rounded-2xl p-5 t-card"
                        >
                            <h3 className="text-sm font-bold uppercase tracking-wider t-accent">
                                {group} · {items.length}
                            </h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {items.map((s) => (
                                    <li
                                        key={s.name}
                                        className="t-chip text-xs sm:text-sm"
                                    >
                                        {s.name}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
