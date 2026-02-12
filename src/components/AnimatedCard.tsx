"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

export function AnimatedCard({ children }: { children: ReactNode }) {
  return (
    <motion.section
      className="card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.section>
  );
}
