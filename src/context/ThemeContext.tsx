import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Theme = "corporateBlue" | "slateGray" | "lightProfessional";

type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const themes = {
  corporateBlue: {
    name: "Emerald",
    colors: {
      background: "#ecfdf5",
      surface: "#ffffff",
      primary: "#059669",
      secondary: "#047857",
      text: "#064e3b",
      textSecondary: "#6ee7b7",
      accent: "#10b981",
      border: "#d1fae5"
    }
  },
  slateGray: {
    name: "Slate Gray",
    colors: {
      background: "#2c3e50",
      surface: "#34495e",
      primary: "#5d7a9e",
      secondary: "#4d6a8f",
      text: "#ecf0f1",
      textSecondary: "#bdc3c7",
      accent: "#7f8fa3",
      border: "#1a252f"
    }
  },
  lightProfessional: {
    name: "Light Professional",
    colors: {
      background: "#fafbfc",
      surface: "#ffffff",
      primary: "#1e40af",
      secondary: "#1a3a66",
      text: "#1f2937",
      textSecondary: "#6b7280",
      accent: "#2563eb",
      border: "#e5e7eb"
    }
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("corporateBlue");

  const toggleTheme = () => {
    const themeKeys = Object.keys(themes) as Theme[];
    const currentIndex = themeKeys.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setTheme(themeKeys[nextIndex]);
  };

  useEffect(() => {
    const root = document.documentElement;
    const currentTheme = themes[theme];
    
    Object.entries(currentTheme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    root.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

export { themes };
