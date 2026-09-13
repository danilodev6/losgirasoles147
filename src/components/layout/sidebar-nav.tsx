import Link from "next/link";

import { cn } from "@/lib/utils";
import {
  NAVIGATION_ITEMS,
  findActiveHref,
  type NavigationItem,
  type NavigationTint,
} from "@/components/layout/navigation";

interface SidebarNavProps {
  items?: NavigationItem[];
  currentPath: string;
  orientation?: "vertical" | "horizontal";
  onNavigate?: () => void;
}

// Soft tinted pill per destination when active; calm gray otherwise. The
// active section is marked by background, strong text, the filled icon chip
// and `aria-current`, never by color alone.
const TINT_STYLES: Record<
  NavigationTint,
  { pill: string; chip: string; chipIdle: string }
> = {
  sky: {
    pill: "bg-sky-100 text-sky-950",
    chip: "bg-sky-500 text-white",
    chipIdle: "bg-sky-100 text-sky-700",
  },
  emerald: {
    pill: "bg-emerald-100 text-emerald-950",
    chip: "bg-emerald-500 text-white",
    chipIdle: "bg-emerald-100 text-emerald-700",
  },
  violet: {
    pill: "bg-violet-100 text-violet-950",
    chip: "bg-violet-500 text-white",
    chipIdle: "bg-violet-100 text-violet-700",
  },
  amber: {
    pill: "bg-amber-100 text-amber-950",
    chip: "bg-amber-500 text-white",
    chipIdle: "bg-amber-100 text-amber-700",
  },
};

// Presentational navigation list. It receives the current path as a prop so
// it stays a server-safe component that is easy to test; the client wrapper
// in `app-navigation.tsx` provides the real pathname. Items stretch to fill
// the available height so every target is effortless to hit.
export function SidebarNav({
  items = NAVIGATION_ITEMS,
  currentPath,
  orientation = "vertical",
  onNavigate,
}: SidebarNavProps) {
  const activeHref = findActiveHref(currentPath, items.map((item) => item.href));

  return (
    <nav aria-label="Secciones principales" className="min-h-0 flex-1">
      <ul
        className={cn(
          "flex gap-2",
          orientation === "vertical" ? "flex-col" : "flex-row",
        )}
      >
        {items.map((item) => {
          const isActive = item.href === activeHref;
          const Icon = item.icon;
          const tint = TINT_STYLES[item.tint];
          return (
            <li
              key={item.href}
              className={cn(orientation === "horizontal" && "flex flex-1")}
            >
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
                className={cn(
                  "group flex min-h-14 items-center font-semibold leading-tight transition-all duration-200",
                  orientation === "vertical"
                    ? "w-full justify-start gap-3 rounded-2xl px-3 py-3 text-left text-base"
                    : "flex-1 flex-col justify-center gap-1.5 rounded-xl px-1 py-2 text-center text-xs",
                  isActive
                    ? `${tint.pill} shadow-sm ring-1 ring-inset ring-black/[0.04]`
                    : cn(
                        "text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-950",
                        orientation === "vertical" && "hover:translate-x-0.5",
                      ),
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex shrink-0 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-105",
                    orientation === "vertical" ? "size-10" : "size-9",
                    isActive ? tint.chip : tint.chipIdle,
                  )}
                >
                  <Icon
                    className={orientation === "vertical" ? "size-5" : "size-[18px]"}
                    strokeWidth={2.1}
                  />
                </span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
