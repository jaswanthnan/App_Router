"use client";

import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  // Determine the page title based on the current route
  let title = "Dashboard"; // Default
  if (pathname.startsWith("/candidates")) title = "Candidates";
  else if (pathname.startsWith("/jobs")) title = "Jobs";
  else if (pathname.startsWith("/search")) title = "Search";

  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">{title}</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors text-xl">
          🔔
        </button>
      </div>
    </header>
  );
}