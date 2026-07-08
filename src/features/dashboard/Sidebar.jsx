import React from "react";
import { LayoutDashboard, History, Plus, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

const Sidebar = ({
  menuOpen,
  setMenuOpen,
  activeTab,
  setActiveTab,
  onNewAnalysis,
  onLogout,
}) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "history", label: "History", icon: History },
  ];

  return (
    <>
      {/* Sidebar aside panel */}
      <aside
        className={`fixed left-0 top-0 h-full w-[280px] bg-surface border-r border-outline-variant flex flex-col p-lg z-50 transition-transform duration-300 md:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"
          } md:flex`}
      >
        <div className="mb-2xl flex flex-col">
          <span className="font-headline-md text-headline-md font-bold text-primary">
            VisionAI
          </span>
          <p className="font-label-md text-label-md text-on-surface-variant">
            Intelligent Insights
          </p>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <Button
                key={item.id}
                variant={isActive ? "secondary" : "ghost"}
                onClick={() => {
                  setActiveTab(item.id);
                  setMenuOpen(false);
                }}
                className="w-full justify-start"
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-primary" : ""}`} />
                {item.label}
              </Button>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="mt-auto pt-6 border-t border-outline-variant">

          <Button
            onClick={() => {
              onNewAnalysis();
              setMenuOpen(false);
            }}
            className="w-full mb-4"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Analysis
          </Button>

          <Button
            variant="outline"
            onClick={onLogout}
            className="w-full justify-start"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>

        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {
        menuOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
            onClick={() => setMenuOpen(false)}
          />
        )
      }
    </>
  );
};

export default Sidebar;