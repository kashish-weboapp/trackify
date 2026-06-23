"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/Context/AuthContext";
import { FaCircleUser } from "react-icons/fa6";
import { IoLogOut } from "react-icons/io5";

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);

  const router = useRouter();

  const { user, logout } = useAuth();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold"
      >
        {user?.first_name?.[0] || "U"}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-zinc-900 border rounded-lg shadow-lg z-50">
          <button
            onClick={() => router.push("/profile")}
            className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-100 dark:hover:bg-zinc-800"
          >
            <FaCircleUser  size={20} />
            Profile
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-3 text-red-600 hover:bg-gray-100 dark:hover:bg-zinc-800"
          >
            <IoLogOut  size={20} />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
