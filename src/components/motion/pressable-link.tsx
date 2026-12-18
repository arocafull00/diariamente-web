"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { PRESS_SCALE, SPRING_PRESS } from "@/lib/motion";

const MotionLink = motion.create(Link);

type PressableLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
} & Partial<Record<`data-${string}`, string>>;

export function PressableLink({
  href,
  className,
  children,
  ...dataAttributes
}: PressableLinkProps) {
  return (
    <MotionLink
      href={href}
      className={className}
      data-cuelume-tap="type"
      {...dataAttributes}
      whileHover={{ y: -2 }}
      whileTap={{ scale: PRESS_SCALE, y: 0 }}
      transition={SPRING_PRESS}
    >
      {children}
    </MotionLink>
  );
}
