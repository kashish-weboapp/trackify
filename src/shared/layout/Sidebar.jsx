"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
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
    icon:  FaTasks,
  },
  {
    name: "Reports",
    href: "/reports",
    icon:  FaFileAlt,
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
          bg-white
          border-r
          flex flex-col

          transition-transform duration-300

          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }

          ${collapsed ? "md:w-20" : "md:w-64"}

          w-64
        `}
      >

        <div className="h-14 border-b flex items-center justify-between px-4">
          {!collapsed && (
            <h2 className="text-xl font-bold">
             Trackify
            </h2>
          )}

          <button
            className="md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <X size={22} />
          </button>
        </div>


        <button
          onClick={onToggle}
          className="
            hidden md:flex
            absolute
            bottom-20
            -right-1
            z-[100]
            h-22
            w-8
            bg-white
            border
            border-gray-200
            rounded-l-lg
            shadow-md
            items-center
            justify-center
            hover:bg-gray-50
            transition-all
          "
        >
          {collapsed ? (
            <ChevronRight size={28} />
          ) : (
            <ChevronLeft size={28} />
          )}
        </button>


        <nav className="flex-1 p-2 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() =>
                  setMobileOpen(false)
                }
                className={`
                  flex items-center
                  ${
                    collapsed
                      ? "justify-center"
                      : "gap-3"
                  }
                  px-2 py-2 rounded-lg
                  transition-all

                  ${
                    active
                      ? "bg-red-800 text-white"
                      : "hover:bg-gray-100"
                  }
                `}
              >
                <Icon
                  size={20}
                  className="shrink-0"
                />

                {!collapsed && (
                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}