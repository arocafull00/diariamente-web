"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { PRESS_SCALE, SPRING_PRESS } from "@/lib/motion";

export function TapButton(props: HTMLMotionProps<"button">) {
  return (
    <motion.button
      whileTap={{ scale: PRESS_SCALE }}
      transition={SPRING_PRESS}
      {...props}
    />
  );
}
