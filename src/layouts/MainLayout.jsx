import { Outlet } from "react-router-dom";
import { useState } from "react";

import { Sidebar } from "../shared/Sidebar.jsx";
import { Topbar } from "../shared/Tobar.jsx";
import { MobileNav } from "../shared/MobileNav.jsx";

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-[320px]">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="px-4 md:px-6 pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <MobileNav />
    </div>
  );
}
