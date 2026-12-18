"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const mounted = useSyncExternalStore(() => () => undefined, () => true, () => false);

  if (!mounted) return <span className="theme-toggle-placeholder" aria-hidden="true" />;

  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <button
      className="icon-button"
      type="button"
      aria-label={`Switch to ${nextTheme} theme`}
      title={`Theme: ${theme ?? "system"}`}
      onClick={() => setTheme(nextTheme)}
    >
      {resolvedTheme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
