import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";

const experiences = experience;

export default function Experience() {
    return (
        <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center mb-12"
            >
                <h2 className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: "var(--app-text)" }}>
                    <span className="t-accent">Experience</span> Journey
                </h2>
                <p className="text-[15px]" style={{ color: "var(--app-muted)" }}>
                    {experiences.length} pengalaman kerja — peran, perusahaan, dan kontribusi utama.
                </p>
            </motion.div>

            <div className="relative" style={{ borderLeft: "2px solid var(--app-line)" }}>
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: idx * 0.2 }}
                        viewport={{ once: true }}
                        className="mb-10 ml-6"
                    >
                        <span
                            className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full"
                            style={{ background: "#2563eb", boxShadow: "0 0 0 4px var(--app-bg)" }}
                        >
                            <Briefcase className="h-3 w-3 text-white" />
                        </span>

                        <div className="p-6 rounded-2xl t-card">
                            <h3 className="text-xl font-bold" style={{ color: "var(--app-text)" }}>
                                {exp.role} —{" "}
                                <span className="t-accent">{exp.company}</span>
                            </h3>
                            <span className="text-sm font-semibold" style={{ color: "var(--app-muted)" }}>{exp.period}</span>

                            <ul className="mt-3 list-disc list-inside space-y-2 text-[15px] leading-relaxed" style={{ color: "var(--app-muted)" }}>
                                {exp.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
