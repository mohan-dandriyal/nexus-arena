"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return <motion.div initial={reduce ? false : { y: 8 }} animate={{ y: 0 }} transition={{ duration: .28, ease: [.2, .7, .2, 1] }}>
    {children}
  </motion.div>;
}
