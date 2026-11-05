"use client";

import React from "react";
import Link from "next/link";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import NotificationCard from "./NotificationCard";
import UserDropdown from "./UserDropdown";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  isCollapsed?: boolean;
  onToggleSidebar?: () => void;
  onSearch?: (query: string) => void;
}

export default function Header({
  sidebarOpen,
  setSidebarOpen,
  isCollapsed = false,
  onToggleSidebar,
  onSearch,
}: HeaderProps) {
  const handleToggle = () => {
    if (onToggleSidebar) {
      onToggleSidebar();
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  return (
    <header className="sticky top-0 z-999 flex w-full border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/95 sm:px-6">
      <div className="flex w-full items-center justify-between gap-4">
        {/* Left Section */}
        <div className="flex flex-1 items-center gap-3 sm:gap-4">
          

          {/* Mobile Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 lg:hidden"
          >
            <div className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-white dark:border-gray-700 dark:bg-gray-800">
              <img
                src="/images/logo/nleta-logo.png"
                alt="National Lift Escalator Testing Agency"
                className="h-7 w-7 select-none object-contain"
              />
            </div>

            <span className="text-base font-bold text-gray-800 dark:text-white/90">
              NLETA
            </span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <NotificationCard />

          <div className="mx-1 hidden h-6 w-px bg-gray-200 dark:bg-gray-800 sm:block" />

          <UserDropdown />
        </div>
      </div>
    </header>
  );
}