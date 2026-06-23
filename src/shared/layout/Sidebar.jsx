"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { IoCalendarSharp } from "react-icons/io5";
import { FaTasks } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { MdTimer } from "react-icons/md";
import { IoIosTime } from "react-icons/io";
const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: TbLayoutDashboardFilled,
  },
  {
    name: "Holiday Calender",
    href: "/holidaycalender",
    icon: IoCalendarSharp,
  },
  {
    name: "Task Completion",
    href: "/taskcompletion",
    icon: FaTasks,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: FaFileAlt,
  },
  {
    name: "Time Claim",
    href: "/timeclaim",
    icon: MdTimer,
  },
  {
    name: "Time Entry",
    href: "/timeentry",
    icon: IoIosTime,
  },
];

export default function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  setMobileOpen,
}) {
  const pathname = usePathname();

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:relative
          top-0 left-0
          z-50
          h-screen
          bg-white dark:bg-zinc-950
          border-r border-slate-200 dark:border-zinc-800/80
          flex flex-col

          transition-transform duration-300

          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}

          ${collapsed ? "md:w-18" : "md:w-50"}

          w-64
        `}
      >
        <div className="h-12 border-b border-slate-200 dark:border-zinc-800/80 flex items-center justify-between px-4">
          {!collapsed && <h2 className="text-xl font-bold text-slate-800 dark:text-zinc-100">Trackify</h2>}

          <button className="md:hidden text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-900 p-1.5 rounded-lg" onClick={() => setMobileOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <button
          onClick={onToggle}
          className="hidden md:flex absolute bottom-20 -right-1  h-22 w-8 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg shadow-md items-center justify-center hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 transition-all cursor-pointer"
        >
          {collapsed ? <ChevronRight size={24} /> : <ChevronLeft size={24} />}
        </button>

        <nav className="flex-1 p-2 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`
                  flex items-center
                  ${collapsed ? "justify-center" : "gap-3"}
                  px-3 py-2.5 rounded-xl
                  transition-all duration-200

                  ${
                    active
                      ? "bg-primary text-primary-foreground font-bold shadow-md shadow-primary/10"
                      : "text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-zinc-900/60"
                  }
                `}
              >
                <Icon size={20} className="shrink-0" />

                {!collapsed && (
                  <span className="text-sm font-medium">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
