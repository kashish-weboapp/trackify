"use client";

import React from "react";
import { useAppearance } from "@/src/Context/AppearanceContext";
import { Check } from "lucide-react";
import { toast } from "sonner";
import ThemeToggle from "@/src/shared/ui/ThemeToggle";

export default function AppearanceTab() {
  const { font, setFont, setAccent, customColor, setCustomColor, fonts } = useAppearance();

  const handleFontChange = (newFont) => {
    setFont(newFont);
    toast.success(`Font changed to ${fonts[newFont]?.name}`, { duration: 1500 });
  };

  const handleCustomColorChange = (hexValue) => {
    setCustomColor(hexValue);
    setAccent("custom");
  };

  return (
    <div className="space-y-6 w-full py-2 animate-fade-in">
 
      <div className="flex items-center justify-between p-5 bg-slate-50/50 dark:bg-zinc-900/30 border border-slate-200/50 dark:border-zinc-900/50 rounded-2xl transition-all duration-300">
        <div className="space-y-0.5">
          <h4 className="text-sm font-bold text-slate-850 dark:text-zinc-200">
            Light / Dark Mode
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Toggle between light and dark display mode themes.
          </p>
        </div>
        <div className="flex items-center">
          <ThemeToggle />
        </div>
      </div>


      <div className="flex items-center justify-between p-5 bg-slate-50/50 dark:bg-zinc-900/30 border border-slate-200/50 dark:border-zinc-900/50 rounded-2xl transition-all duration-300">
        <div className="space-y-0.5">
          <h4 className="text-sm font-bold text-slate-850 dark:text-zinc-200">
            Choose Accent Theme
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Select any custom accent color for the workspace.
          </p>
        </div>
        <div className="relative flex items-center">
          <button
            onClick={() => document.getElementById("custom-color-input").click()}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-slate-350 dark:hover:border-zinc-700 shadow-sm transition-all duration-300 cursor-pointer hover:scale-102 active:scale-98"
            title="Pick Custom Color"
          >
            <span
              className="w-5 h-5 rounded-md border border-slate-200/60 dark:border-zinc-750 shadow-inner flex-shrink-0"
              style={{ backgroundColor: customColor }}
            />
            <span className="text-xs font-mono font-bold text-slate-700 dark:text-zinc-300">
              {customColor.toUpperCase()}
            </span>
          </button>
          <input
            id="custom-color-input"
            type="color"
            value={customColor}
            onChange={(e) => handleCustomColorChange(e.target.value)}
            className="absolute inset-0 opacity-0 w-0 h-0 pointer-events-none"
          />
        </div>
      </div>

     
      <div className="p-5 bg-slate-50/50 dark:bg-zinc-900/30 border border-slate-200/50 dark:border-zinc-900/50 rounded-2xl space-y-4 transition-all duration-300">
        <div className="space-y-0.5">
          <h4 className="text-sm font-bold text-slate-850 dark:text-zinc-200">
            Choose Font
          </h4>
          <p className="text-xs text-slate-500 dark:text-zinc-400">
            Select the font face to be applied across the entire workspace layout.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(fonts).map(([key, item]) => {
            const isSelected = font === key;

            return (
              <button
                key={key}
                onClick={() => handleFontChange(key)}
                className={`px-4 py-3.5 rounded-xl border bg-white dark:bg-zinc-900 text-xs font-semibold tracking-wide transition-all duration-300 flex items-center justify-between hover:scale-101
                  ${
                    isSelected
                      ? "border-primary ring-1 ring-primary/20 bg-slate-50/50 dark:bg-zinc-900 shadow-sm"
                      : "border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700"
                  }`}
                style={{ fontFamily: item.value }}
              >
                <span className="text-slate-800 dark:text-zinc-200">
                  {item.name}
                </span>
                {isSelected && (
                  <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm ml-2">
                    <Check size={10} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
