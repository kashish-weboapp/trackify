"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() =>
        setTheme(isDark ? "light" : "dark")
      }
      className="
        relative
        flex
        h-10
        w-20
        items-center
        rounded-full
        bg-slate-200
        p-1
        dark:bg-slate-700
      "
    >
      <div
        className={`
          absolute
          flex
          h-8
          w-8
          items-center
          justify-center
          rounded-full
          bg-white
          shadow
          transition-all
          duration-300
          ${
            isDark
              ? "translate-x-10"
              : "translate-x-0"
          }
        `}
      >
        {isDark ? (
          <FiMoon size={16} />
        ) : (
          <FiSun size={16} />
        )}
      </div>
    </button>
  );
}