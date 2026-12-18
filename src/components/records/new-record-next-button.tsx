"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { PRESS_SCALE_SM, SPRING_PRESS } from "@/lib/motion";
import { cn } from "@/lib/utils";

type NewRecordNextButtonProps = {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
  className?: string;
};

export function NewRecordNextButton({
  onClick,
  disabled = false,
  label = "Continuar",
  className,
}: NewRecordNextButtonProps) {
  return (
    <motion.button
      type="button"
      data-cuelume-tap=""
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      whileTap={{ scale: PRESS_SCALE_SM }}
      transition={SPRING_PRESS}
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-full btn-primary disabled:opacity-30",
        className,
      )}
    >
      <ArrowRight className="size-6" aria-hidden="true" />
    </motion.button>
  );
}
