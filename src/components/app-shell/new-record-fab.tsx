"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { PRESS_SCALE, SPRING_UI } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

const FAB_ROUTES = new Set(["/mis-registros"]);

export function NewRecordFab() {
  const pathname = usePathname();

  if (!FAB_ROUTES.has(pathname)) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 pb-[env(safe-area-inset-bottom)] lg:hidden">
      <div className="mx-auto flex max-w-lg justify-end px-4">
        <MotionLink
          href="/nuevo-registro"
          data-cuelume-tap=""
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileTap={{ scale: PRESS_SCALE }}
          transition={SPRING_UI}
          className={cn(buttonVariants({ size: "lg" }), "pointer-events-auto")}
        >
          <Plus className="size-5 shrink-0" strokeWidth={2.5} />
          <span>Nuevo registro</span>
        </MotionLink>
      </div>
    </div>
  );
}
