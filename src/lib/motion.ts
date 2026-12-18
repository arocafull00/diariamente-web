import type { Transition } from "motion/react";

export const SPRING_PRESS = {
  type: "spring",
  visualDuration: 0.15,
  bounce: 0,
} as const satisfies Transition;

export const SPRING_UI = {
  type: "spring",
  visualDuration: 0.3,
  bounce: 0,
} as const satisfies Transition;

export const SPRING_EXPRESSIVE = {
  type: "spring",
  visualDuration: 0.45,
  bounce: 0.3,
} as const satisfies Transition;

export const PRESS_SCALE = 0.97;

export const PRESS_SCALE_SM = 0.92;
