"use client";

import { motion, type Variants } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};

const playedPathnames = new Set<string>();

type StaggerListProps = {
  children: React.ReactNode;
  className?: string;
};

export function StaggerList({ children, className }: StaggerListProps) {
  const pathname = usePathname();
  const [shouldAnimate] = useState(() => !playedPathnames.has(pathname));

  useEffect(() => {
    playedPathnames.add(pathname);
  }, [pathname]);

  return (
    <motion.div
      variants={listVariants}
      initial={shouldAnimate ? "hidden" : false}
      animate="show"
      className={className}
    >
      {children}
    </motion.div>
  );
}
