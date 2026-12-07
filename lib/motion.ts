"use client";

import { motion } from "motion/react";
import type { Variants } from "motion/react";

export const MotionDiv = motion.div;
export const MotionSection = motion.section;

export const navVariants: Variants = {
  isBlind: { y: 30, scale: 0.85, transition: { duration: 0.8 } },
  isNotBlind: { scale: 1, y: 0, transition: { duration: 0.8 } },
};

export const nerdAlertVariants: Variants = {
  isBlind: { opacity: 1, visibility: "visible", transition: { duration: 0.7 } },
  isNotBlind: {
    opacity: 0,
    scale: 1.1,
    visibility: "hidden",
    transition: { duration: 0.05 },
  },
};

export const headlineVariants: Variants = {
  isBlind: { scale: 0.8, transition: { duration: 0.5 } },
  isNotBlind: { scale: 1, transition: { duration: 0.8, delay: 0.3 } },
};
