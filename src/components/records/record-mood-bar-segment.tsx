"use client";

import { motion } from "motion/react";

import { SPRING_UI } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RecordMoodBarSegmentProps = {
  percent: number;
  index: number;
  className: string;
};

export function RecordMoodBarSegment({
  percent,
  index,
  className,
}: RecordMoodBarSegmentProps) {
  return (
    <motion.span
      initial={{ width: 0 }}
      animate={{ width: `${percent}%` }}
      transition={{ ...SPRING_UI, delay: 0.15 + index * 0.08 }}
      className={cn("h-full rounded-full", className)}
    />
  );
}
