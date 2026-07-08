import React from "react";
import { Menu, Sun, Moon } from "lucide-react";

const Header = ({
  setMenuOpen,
  isDarkMode,
  toggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant h-16 flex justify-between items-center px-gutter">
      <div className="flex items-center gap-md">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden p-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          aria-label="Toggle Navigation Menu"
        >
          <Menu className="w-6 h-6" />
        </button>

        <h1 className="font-headline-md text-headline-md font-semibold text-on-surface">
          AI Vision Assistant
        </h1>
      </div>

      <div className="flex items-center gap-md">
        {/* Dark Mode Toggle */}
        <button
          onClick={toggleTheme}
          className="p-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          aria-label="Toggle Dark Mode"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;