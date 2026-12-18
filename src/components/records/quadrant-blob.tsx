"use client";

import { motion } from "motion/react";

import { Face } from "@/components/faces/face";
import type { MoodQuadrant } from "@/db/schema";
import { MOOD_STYLES } from "@/lib/emotions";
import type { FaceId } from "@/lib/faces";
import { PRESS_SCALE_SM, SPRING_EXPRESSIVE, SPRING_PRESS } from "@/lib/motion";
import { cn } from "@/lib/utils";

type QuadrantBlobProps = {
  quadrant: MoodQuadrant;
  label: string;
  faceId: FaceId;
  index: number;
  onSelect: () => void;
};

export function QuadrantBlob({
  quadrant,
  label,
  faceId,
  index,
  onSelect,
}: QuadrantBlobProps) {
  const styles = MOOD_STYLES[quadrant];
  const direction = index % 2 ? "reverse" : "normal";
  const ghostClassName = cn(
    "pointer-events-none absolute inset-0 rounded-full mix-blend-multiply motion-safe:animate-mood-ghost",
    styles.ghost,
  );

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ ...SPRING_EXPRESSIVE, delay: index * 0.07 }}
    >
      <div
        className="relative motion-safe:animate-mood-float"
        style={{ animationDuration: `${6.5 + index * 0.8}s`, animationDelay: `${-index * 1.7}s` }}
      >
        <span
          className={ghostClassName}
          style={{
            animationDuration: `${6 + index * 0.7}s, ${4.5 + index * 0.6}s`,
            animationDelay: `${-index * 1.3}s`,
            animationDirection: direction,
          }}
          aria-hidden="true"
        />
        <span
          className={cn(ghostClassName, "[--orbit-radius:5%] [--orbit-scale:1.02]")}
          style={{
            animationDuration: `${8.5 + index * 0.5}s, ${5.5 + index * 0.4}s`,
            animationDelay: `${-index * 2.1 - 3}s`,
            animationDirection: direction === "normal" ? "reverse" : "normal",
          }}
          aria-hidden="true"
        />
        <motion.button
          type="button"
          data-cuelume-open=""
          data-cuelume-theme="bubble"
          onClick={onSelect}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: PRESS_SCALE_SM }}
          transition={SPRING_PRESS}
          style={{ animationDuration: `${4 + index * 0.5}s`, animationDelay: `${-index * 1.1}s` }}
          className={cn(
            "relative flex aspect-square w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-full p-4 text-center text-mood-foreground outline-none focus-visible:ring-4 focus-visible:ring-ring/50 motion-safe:animate-mood-wobble",
            styles.tones[3],
          )}
        >
          <Face
            faceId={faceId}
            size={96}
            priority
            className="relative w-[38%] drop-shadow-sm"
          />
          <span className="relative font-display text-base leading-tight font-medium whitespace-pre-line sm:text-lg">
            {label}
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
}
