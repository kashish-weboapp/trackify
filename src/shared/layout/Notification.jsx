"use client";

import { X } from "lucide-react";
import Notification from "./Notification";

export default function NotificationPanel({
  open,
  onClose,
}) {
  return (
    <>
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={onClose}
          />

          <div
            className={`
              fixed top-0 right-0
              h-screen
              w-full sm:w-[400px]
              bg-white
              border-l
              shadow-xl
              z-50
              transition-transform duration-300
            `}
          >
            <div className="h-12 border-b flex items-center justify-between px-4">
              <h2 className="font-semibold text-lg">
                Notifications
              </h2>

              <button onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <div className="h-[calc(100vh-56px)] overflow-y-auto">
              <Notification />
            </div>
          </div>
        </>
      )}
    </>
  );
}