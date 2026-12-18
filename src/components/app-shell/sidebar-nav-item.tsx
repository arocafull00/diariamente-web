"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { NavIcon } from "./nav-icon";
import type { NavItem } from "./nav-items";

export function SidebarNavItem({ href, label, icon }: NavItem) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      data-cuelume-tap="type"
      className={cn(
        "group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
        active
          ? "bg-mood-lp-soft text-primary"
          : "text-muted-foreground hover:bg-secondary hover:text-foreground",
      )}
    >
      <span className="flex items-center gap-3 transition-[translate,scale] duration-150 ease-out-quart group-hover:translate-x-0.5 group-active:scale-97">
        <NavIcon name={icon} className="size-8" />
        {label}
      </span>
    </Link>
  );
}
