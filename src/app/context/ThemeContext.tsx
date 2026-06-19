import { createContext, useContext, useState, ReactNode } from "react";

export type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => {},
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem("app-theme") as Theme) || "light";
  });

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("app-theme", t);
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

// CSS custom properties — applied to the root container via style prop
export const DARK_VARS: Record<string, string> = {
  "--t-bg": "#07162E",
  "--t-surface": "#0A1E3D",
  "--t-surface-2": "#102B55",
  "--t-text": "#ffffff",
  "--t-muted": "#94A9C9",
  "--t-border": "#224066",
  "--t-border-hi": "rgba(255,255,255,0.13)",
  "--t-overlay": "rgba(255,255,255,0.06)",
  "--t-header": "rgba(7,22,46,0.94)",
  "--t-nav": "rgba(5,17,36,0.97)",
  "--t-track": "rgba(0,0,0,0.45)",
  "--t-card-gradient-from": "#0D2B62",
  "--t-card-gradient-to": "#07162E",
};

export const LIGHT_VARS: Record<string, string> = {
  "--t-bg": "#F3F7FC",
  "--t-surface": "#FFFFFF",
  "--t-surface-2": "#E8F1FF",
  "--t-text": "#071B35",
  "--t-muted": "#607089",
  "--t-border": "rgba(7,27,53,0.10)",
  "--t-border-hi": "rgba(0,119,255,0.22)",
  "--t-overlay": "rgba(0,119,255,0.08)",
  "--t-header": "rgba(243,247,252,0.94)",
  "--t-nav": "rgba(255,255,255,0.97)",
  "--t-track": "rgba(7,27,53,0.10)",
  "--t-card-gradient-from": "#FFFFFF",
  "--t-card-gradient-to": "#DCEBFF",
};
