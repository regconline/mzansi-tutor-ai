"use client";
import { motion } from "framer-motion";

export function ProgressRing({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 45;
  const dash = circumference - (score / 100) * circumference;

  return (
    <svg width="120" height="120" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="45" stroke="#ffffff30" strokeWidth="10" fill="none" />
      <motion.circle
        cx="60"
        cy="60"
        r="45"
        stroke="#7c5cff"
        strokeWidth="10"
        fill="none"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: dash }}
        transition={{ duration: 0.8 }}
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
      />
      <text x="60" y="66" textAnchor="middle" fill="white" fontSize="20">{score}%</text>
    </svg>
  );
}
