"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="
        relative
        flex
        h-10
        w-20
        cursor-pointer
        items-center
        rounded-full
        border
        border-slate-200/85
        bg-gradient-to-b
        from-slate-100
        to-slate-200
        p-1
        shadow-inner
        transition-all
        duration-500
        hover:scale-105
        hover:shadow-md
        active:scale-95
        focus:outline-none
        focus:ring-2
        focus:ring-primary/40
        dark:border-zinc-800/80
        dark:from-zinc-900
        dark:to-zinc-950
        dark:shadow-black/50
      "
      aria-label="Toggle Theme"
    >
      <div
        className={`
          flex
          h-8
          w-8
          transform
          items-center
          justify-center
          rounded-full
          shadow-md
          transition-all
          duration-500
          ease-in-out
          ${
            isDark
              ? "translate-x-10 rotate-180 bg-zinc-800 text-indigo-400"
              : "translate-x-0 rotate-0 bg-white text-amber-500"
          }
        `}
      >
        {isDark ? (
          <FiMoon size={16} className="transition-transform duration-500" />
        ) : (
          <FiSun size={16} className="transition-transform duration-500" />
        )}
      </div>
    </button>
  );
}