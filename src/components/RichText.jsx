import { rich } from "../data/portfolio";

/** Render teks berbasis data: **bold** menjadi <strong>. */
export default function RichText({ text, className = "" }) {
    return (
        <p className={className}>
            {rich(text).map((part, i) =>
                part.b ? <strong key={i}>{part.t}</strong> : <span key={i}>{part.t}</span>
            )}
        </p>
    );
}
