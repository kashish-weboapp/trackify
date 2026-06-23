"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import NotificationPanel from "./Notification";

export default function ProjectLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  return (
    <div className="flex h-screen">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          setMobileOpen={setMobileOpen}
          setNotificationOpen={setNotificationOpen}
        />

        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>

        <NotificationPanel
          open={notificationOpen}
          onClose={() => setNotificationOpen(false)}
        />
      </div>
    </div>
  );
}
