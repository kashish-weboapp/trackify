"use client";

import React, { useState } from "react";
import PersonalTab from "../components/PersonalTab";
import AppearanceTab from "../components/AppearanceTab";


export default function Profile() {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="w-full space-y-8 animate-fade-in py-4">

      <div className="flex justify-center border-b border-slate-200 dark:border-zinc-800/80">

        <button
          onClick={() => setActiveTab("personal")}
          className={`flex items-center gap-2.5 px-5 py-3.5 border-b-2 text-sm font-semibold tracking-wide transition-all duration-300
            ${
              activeTab === "personal"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300"
            }`}
        >
        
          Personal Profile
        </button>


        <button
          onClick={() => setActiveTab("appearance")}
          className={`flex items-center gap-2.5 px-5 py-3.5 border-b-2 text-sm font-semibold tracking-wide transition-all duration-300
            ${
              activeTab === "appearance"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-zinc-300"
            }`}
        >
         
          Appearance Settings
        </button>
      </div>

      <div className="bg-white dark:bg-zinc-900 border dark:border-zinc-800 shadow-sm rounded-2xl p-6 sm:p-8 transition-all duration-300">
        {activeTab === "personal" ? (
          <PersonalTab />
        ) : (
          <AppearanceTab />
        )}
      </div>
    </div>
  );
}
