"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

/** App-wide motion settings: transform/layout animations respect the user's reduced-motion preference. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
