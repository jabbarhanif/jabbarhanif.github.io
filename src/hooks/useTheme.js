import { useCallback, useEffect, useState } from "react";

const KEY = "hanif-theme"; // "light" | "dark" | "auto"

function resolveInitial() {
  if (typeof window === "undefined") return "auto";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "light" || saved === "dark" || saved === "auto") return saved;
  } catch { /* abaikan */ }
  return "auto";
}

export function useTheme() {
  const [theme, setThemeState] = useState(resolveInitial);

  const apply = useCallback((t) => {
    const root = document.documentElement;
    if (t === "auto") {
      root.removeAttribute("data-theme");
      try {
        root.style.colorScheme = window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
      } catch { /* abaikan */ }
    } else {
      root.setAttribute("data-theme", t);
      root.style.colorScheme = t;
    }
  }, []);

  useEffect(() => {
    apply(theme);
    try {
      window.localStorage.setItem(KEY, theme);
    } catch { /* abaikan */ }
  }, [theme, apply]);

  useEffect(() => {
    if (theme !== "auto") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("auto");
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener?.(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener?.(onChange);
    };
  }, [theme, apply]);

  const setTheme = useCallback((t) => {
    if (t === "light" || t === "dark" || t === "auto") setThemeState(t);
  }, []);

  return { theme, setTheme };
}
