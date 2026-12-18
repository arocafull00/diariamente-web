"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { NavIcon } from "./nav-icon";
import {
  clinicItems,
  patientItems,
  psychologistItems,
  type NavItem,
} from "./nav-items";

const HIDDEN_ROUTES = new Set(["/nuevo-registro"]);

function BottomNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  if (HIDDEN_ROUTES.has(pathname)) {
    return null;
  }

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] lg:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-lg items-stretch justify-around rounded-full border border-border bg-background/90 px-2 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/75">
        {items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              data-cuelume-tap="type"
              className={cn(
                "group flex min-w-0 flex-1 flex-col items-center gap-1 px-2 py-2 text-xs font-medium transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <span className="relative flex h-8 w-14 items-center justify-center transition-[scale] duration-150 ease-out-quart group-active:scale-92">
                <span
                  className={cn(
                    "absolute inset-0 rounded-full bg-mood-lp-soft transition-[opacity,scale] duration-200 ease-out-quart",
                    active ? "opacity-100" : "scale-75 opacity-0",
                  )}
                  aria-hidden="true"
                />
                <NavIcon name={item.icon} className="relative size-7" />
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function PatientNavigation() {
  return <BottomNav items={patientItems} />;
}

export function PsychologistNavigation() {
  return <BottomNav items={psychologistItems} />;
}

export function ClinicNavigation() {
  return <BottomNav items={clinicItems} />;
}
