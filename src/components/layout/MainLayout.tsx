import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer.tsx";
import Navbar from "./Navbar.tsx";
import SidebarNav from "./SidebarNav.tsx";

const MainLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-gray-50">
      {/* Top navigation */}
      <Navbar />

      {/* Body: Sidebar + Content */}
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex md:flex-col md:w-64 bg-[#0B1B3F] text-white min-h-[calc(100vh-64px)]">
          <div className="px-2 py-4 flex-1 overflow-y-auto">
            <SidebarNav />
          </div>
          <div className="px-4 py-4 border-t border-white/10">
            {/* Optional: marketing card or help section */}
            <div className="rounded-lg bg-indigo-600/20 p-4">
              <div className="text-sm font-medium">Grow Business</div>
              <div className="text-xs text-white/80 mt-1">
                Explore our marketing solutions
              </div>
              <button className="mt-3 w-full rounded-md bg-indigo-500 px-3 py-2 text-sm font-semibold">
                Read More
              </button>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 min-h-[calc(100vh-64px)] px-4 md:px-6 lg:px-8 py-6">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
