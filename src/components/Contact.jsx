import { MessageCircle, Mail, Linkedin, Github } from "lucide-react";
import { contacts } from "../data/portfolio";

const ICONS = {
    whatsapp: MessageCircle,
    email: Mail,
    linkedin: Linkedin,
    github: Github,
};

export default function Contact() {
    return (
        <>
            <section id="contact" className="not-prose py-12 sm:py-16">
                <div className="mx-auto max-w-3xl">
                    <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: "var(--app-text)" }}>Contact</h2>
                    <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--app-muted)" }}>
                        Butuh bantuan atau ingin kolaborasi? Silakan hubungi salah satu dari {contacts.length} kanal di bawah — respons cepat via WhatsApp & email.
                    </p>

                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {contacts.map((c) => {
                            const Icon = ICONS[c.id] || Mail;
                            return (
                                <li key={c.id}>
                                    <a
                                        href={c.href}
                                        {...(c.href.startsWith("http")
                                            ? { target: "_blank", rel: "noopener noreferrer" }
                                            : {})}
                                        className="group flex items-center justify-between rounded-2xl px-4 py-3 transition hover:-translate-y-0.5 min-h-[56px] touch-manipulation"
                                        style={{ border: "1px solid var(--app-line)", background: "var(--app-card)", color: "var(--app-text)" }}
                                        aria-label={`${c.label}: ${c.value}`}
                                    >
                                        <span className="flex items-center gap-3">
                                            <span
                                                className="grid h-9 w-9 place-items-center rounded-lg"
                                                style={{ background: "var(--app-accent-soft)", color: "var(--app-accent)" }}
                                            >
                                                <Icon className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                            <span className="font-bold">{c.label}</span>
                                        </span>
                                        <span className="text-sm font-medium" style={{ color: "var(--app-muted)" }}>{c.value}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>
        </>
    );
}
