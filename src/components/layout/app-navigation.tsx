"use client";

import { House, LogOut } from "lucide-react";
import { usePathname } from "next/navigation";

import { SidebarNav } from "@/components/layout/sidebar-nav";
import { logoutAction } from "@/lib/auth-actions";
import { SITE_NAME } from "@/lib/site";

// Client shell that wires the presentational SidebarNav to the real pathname.
// Desktop shows a floating full-height sidebar; narrow widths get a basic top
// bar with the same four destinations. Only one of them is visible at a time.
export function AppNavigation() {
  const currentPath = usePathname();

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-zinc-200/80 bg-white/90 px-5 py-6 shadow-[12px_0_40px_rgba(24,24,27,0.04)] backdrop-blur-xl md:flex">
        <div className="flex items-center gap-3 px-2 pb-7">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/20"
          >
            <House className="size-5" strokeWidth={2.25} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xl font-bold tracking-tight text-zinc-950">
              {SITE_NAME}
            </p>
            <p className="mt-0.5 text-xs font-medium tracking-wide text-zinc-500">
              Gestión de reservas
            </p>
          </div>
        </div>
        <SidebarNav currentPath={currentPath} orientation="vertical" />
        <div className="mt-auto px-2 pt-4">
          <button
            type="button"
            onClick={() => logoutAction()}
            className="flex min-h-12 w-full items-center gap-3 rounded-lg px-2 text-base font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
          >
            <LogOut aria-hidden="true" className="size-5 shrink-0" />
            Cerrar sesión
          </button>
        </div>
      </aside>
      <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/95 p-3 shadow-sm backdrop-blur md:hidden">
        <div className="mb-2 flex items-center justify-between gap-2 px-1">
          <div className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-violet-500 text-white"
            >
              <House className="size-4" />
            </span>
            <p className="truncate text-base font-bold tracking-tight">
              {SITE_NAME}
            </p>
          </div>
          <button
            type="button"
            onClick={() => logoutAction()}
            className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
          >
            <LogOut aria-hidden="true" className="size-5 shrink-0" />
            Salir
          </button>
        </div>
        <SidebarNav currentPath={currentPath} orientation="horizontal" />
      </header>
    </>
  );
}
