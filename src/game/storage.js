// Progress eksplorasi — tersimpan di localStorage (tanpa login).
const KEY = "hanif:game:progress:v1";

const DEFAULTS = { discovered: [], completed: false, easter: false, reduceMotion: null };

export function loadProgress() {
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return { ...DEFAULTS };
        const parsed = JSON.parse(raw);
        return {
            ...DEFAULTS,
            ...parsed,
            discovered: Array.isArray(parsed.discovered) ? parsed.discovered : [],
        };
    } catch {
        return { ...DEFAULTS };
    }
}

export function saveProgress(p) {
    try {
        localStorage.setItem(KEY, JSON.stringify(p));
    } catch {
        /* mode privat / storage penuh — abaikan */
    }
}
