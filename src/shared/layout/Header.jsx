"use client";

import { Menu } from "lucide-react";
import { MdNotificationsActive } from "react-icons/md";
import ProfileDropdown from "./ProfileDropdown";

export default function Header({ setMobileOpen, setNotificationOpen }) {
  return (
    <header className="h-14 border-b bg-background flex items-center justify-between px-4 md:px-6">
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100"
      >
        <Menu size={28} />
      </button>

      <div className="ml-auto flex items-center gap-1">
        <button
          onClick={() => setNotificationOpen(true)}
          className="relative p-2 rounded-lg hover:bg-gray-100"
        >
          <MdNotificationsActive size={24} />
        </button>

        <ProfileDropdown />
      </div>
    </header>
  );
}
