"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { y: 14 }} animate={{ y: 0 }} transition={{ duration: .45 }}>{children}</motion.div>;
}
