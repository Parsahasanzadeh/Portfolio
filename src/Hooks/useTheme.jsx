import { useEffect, useState } from "react";

export function useTheme() {
    const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "night");

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            localStorage.setItem("theme", theme);
        } catch {}
    }, [theme]);

    const toggle = () => setTheme((t) => (t === "night" ? "day" : "night"));
    return { theme, toggle };
}
