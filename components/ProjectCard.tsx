"use client";
import { motion } from "framer-motion";

interface ProjectCardProps {
  id: string;
  name: string;
  desc: string;
  stack: string[];
  status: string;
  github: string;
  index: number;
  inView: boolean;
}

export default function ProjectCard({
  id,
  name,
  desc,
  stack,
  status,
  github,
  index,
  inView,
}: ProjectCardProps) {
  const statusColor =
    status === "COMPLETED"
      ? "text-accent-green border-accent-green/30 bg-accent-green/5"
      : status === "IN PROGRESS"
        ? "text-accent-orange border-accent-orange/30 bg-accent-orange/5"
        : "text-text-dim border-text-dim/30 bg-text-dim/5";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
      whileHover={{ y: -4, boxShadow: "0 0 30px rgba(0,255,65,0.15)" }}
      className="card-glow bg-bg-card p-5 md:p-6 flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <span className="font-orbitron font-bold text-text-dim text-xs">
          [{id}]
        </span>
        <span
          className={`font-mono text-[9px] tracking-[2px] px-2 py-1 border ${statusColor}`}
        >
          {status}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-orbitron font-bold text-text-primary text-sm tracking-wider mb-3">
        {name}
      </h3>
      <div className="w-10 h-[1px] bg-accent-green/30 mb-3" />

      {/* Description */}
      <p className="font-mono text-xs text-text-secondary leading-relaxed mb-4 flex-1">
        {desc}
      </p>

      {/* Stack */}
      <div className="mb-5">
        <p className="font-rajdhani text-text-dim text-[10px] tracking-[2px] uppercase mb-2">
          STACK:
        </p>
        <div className="flex flex-wrap gap-2">
          {stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] text-accent-cyan border border-accent-cyan/20 px-2 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="flex gap-4 mt-auto">
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-accent-green hover:text-accent-cyan transition-colors tracking-wider"
          aria-label={`View ${name} source code`}
        >
          SOURCE CODE →
        </a>
      </div>
    </motion.div>
  );
}
