"use client";
import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  percent: number;
  index: number;
  inView: boolean;
}

export default function SkillBar({ name, percent, index, inView }: SkillBarProps) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-xs text-text-primary tracking-wider group-hover:text-accent-green transition-colors">
          {name}
        </span>
        <motion.span
          className="font-mono text-xs text-accent-green"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 + index * 0.1 }}
        >
          {percent}%
        </motion.span>
      </div>
      <div className="skill-bar-bg h-2 rounded-full overflow-hidden">
        <motion.div
          className="skill-bar-fill h-full rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: `${percent}%` } : { width: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.34, 1.56, 0.64, 1],
            delay: index * 0.1,
          }}
        />
      </div>
    </div>
  );
}
