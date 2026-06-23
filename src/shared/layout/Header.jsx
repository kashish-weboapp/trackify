"use client";

import { Menu } from "lucide-react";
import { MdNotificationsActive } from "react-icons/md";
import ProfileDropdown from "./ProfileDropdown";

export default function Header({ setMobileOpen, setNotificationOpen }) {
  return (
    <header className="h-12 border-b border-slate-200 dark:border-zinc-800/80 bg-background flex items-center justify-between px-4 md:px-6">
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-700 dark:text-zinc-300"
      >
        <Menu size={28} />
      </button>

      <div className="ml-auto flex items-center gap-1">
        <button
          onClick={() => setNotificationOpen(true)}
          className="relative p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/60 text-slate-700 dark:text-zinc-300"
        >
          <MdNotificationsActive size={24} />
        </button>

        <ProfileDropdown />
      </div>
    </header>
  );
}
