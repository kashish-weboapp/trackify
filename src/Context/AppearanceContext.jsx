"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useTheme } from "next-themes";

const AppearanceContext = createContext();

const accents = {
  red: {
    name: "Crimson Red",
    light: { primary: "#c2410c", foreground: "#ffffff", ring: "#ea580c" },
    dark: { primary: "#ef4444", foreground: "#ffffff", ring: "#f87171" },
  },
  blue: {
    name: "Royal Blue",
    light: { primary: "#1d4ed8", foreground: "#ffffff", ring: "#3b82f6" },
    dark: { primary: "#3b82f6", foreground: "#ffffff", ring: "#60a5fa" },
  },
  green: {
    name: "Emerald Green",
    light: { primary: "#047857", foreground: "#ffffff", ring: "#10b981" },
    dark: { primary: "#10b981", foreground: "#ffffff", ring: "#34d399" },
  },
  indigo: {
    name: "Deep Indigo",
    light: { primary: "#4338ca", foreground: "#ffffff", ring: "#6366f1" },
    dark: { primary: "#6366f1", foreground: "#ffffff", ring: "#818cf8" },
  },
  violet: {
    name: "Violet Purple",
    light: { primary: "#6d28d9", foreground: "#ffffff", ring: "#8b5cf6" },
    dark: { primary: "#8b5cf6", foreground: "#ffffff", ring: "#a78bfa" },
  },
  amber: {
    name: "Amber Orange",
    light: { primary: "#b45309", foreground: "#ffffff", ring: "#f59e0b" },
    dark: { primary: "#f59e0b", foreground: "#171717", ring: "#fbbf24" },
  },
};

const fonts = {
  geist: {
    name: "Geist Sans",
    value: "var(--font-geist-sans), sans-serif",
  },
  inter: {
    name: "Inter",
    value: "var(--font-inter), sans-serif",
  },
  outfit: {
    name: "Outfit",
    value: "var(--font-outfit), sans-serif",
  },
  playfair: {
    name: "Playfair Display",
    value: "var(--font-playfair), serif",
  },
  mono: {
    name: "JetBrains Mono",
    value: "var(--font-jetbrains-mono), monospace",
  },
  poppins: {
    name: "Poppins",
    value: "var(--font-poppins), sans-serif",
  },
};

export const AppearanceProvider = ({ children }) => {
  const { resolvedTheme } = useTheme();
  const [font, setFont] = useState("inter");
  const [accent, setAccent] = useState("red");
  const [customColor, setCustomColor] = useState("#4f46e5"); 
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedFont = localStorage.getItem("app-font") || "inter";
    const savedAccent = localStorage.getItem("app-accent") || "red";
    const savedCustom = localStorage.getItem("app-custom-accent") || "#4f46e5";
    
    const timer = setTimeout(() => {
      setFont(savedFont);
      setAccent(savedAccent);
      setCustomColor(savedCustom);
      setMounted(true);
    }, 0);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    if (!mounted) return;

    
    const activeFont = fonts[font]?.value || fonts.geist.value;
    document.body.style.fontFamily = activeFont;
    localStorage.setItem("app-font", font);
  }, [font, mounted]);

  useEffect(() => {
    if (!mounted) return;

    let colors;
    if (accent === "custom") {
      
      const hex = customColor.replace("#", "");
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      colors = {
        primary: customColor,
        foreground: luminance > 0.65 ? "#171717" : "#ffffff",
        ring: customColor,
      };
    } else {
      const activeAccent = accents[accent] || accents.red;
      const mode = resolvedTheme === "dark" ? "dark" : "light";
      colors = activeAccent[mode];
    }

    const root = document.documentElement;
    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--primary-foreground", colors.foreground);
    root.style.setProperty("--ring", colors.ring);

    localStorage.setItem("app-accent", accent);
    localStorage.setItem("app-custom-accent", customColor);
  }, [accent, customColor, resolvedTheme, mounted]);

  return (
    <AppearanceContext.Provider
      value={{
        font,
        setFont,
        accent,
        setAccent,
        customColor,
        setCustomColor,
        fonts,
        accents,
      }}
    >
      {children}
    </AppearanceContext.Provider>
  );
};

export const useAppearance = () => {
  const context = useContext(AppearanceContext);
  if (!context) {
    throw new Error("useAppearance must be used within an AppearanceProvider");
  }
  return context;
};
