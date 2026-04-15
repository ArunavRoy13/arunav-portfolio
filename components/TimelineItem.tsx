"use client";
import { motion } from "framer-motion";

interface TimelineItemProps {
  year: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  details: string[];
  index: number;
  inView: boolean;
}

export default function TimelineItem({
  year,
  degree,
  institution,
  location,
  status,
  details,
  index,
  inView,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
      className="relative pl-10 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-[6px] top-[14px] bottom-0 w-[2px] bg-gradient-to-b from-accent-green/50 to-transparent" />

      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ delay: 0.2 + index * 0.2, duration: 0.3 }}
        className="timeline-dot absolute left-0 top-[6px]"
      />

      {/* Year label */}
      <p className="font-mono text-xs text-accent-green tracking-wider mb-3">
        {year}
      </p>

      {/* Card */}
      <div className="card-glow bg-bg-card p-5 md:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="font-orbitron font-bold text-text-primary text-sm tracking-wider">
              {degree}
            </h3>
            <p className="font-rajdhani text-text-secondary text-sm mt-1">
              {institution}, {location}
            </p>
          </div>
          <span
            className={`font-mono text-[10px] tracking-[2px] px-3 py-1 border whitespace-nowrap self-start ${
              status === "COMPLETED"
                ? "text-accent-cyan border-accent-cyan/30 bg-accent-cyan/5"
                : "text-accent-orange border-accent-orange/30 bg-accent-orange/5"
            }`}
          >
            {status === "COMPLETED" ? "COMPLETED ✓" : status}
          </span>
        </div>

        {details.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {details.map((detail) => (
              <span
                key={detail}
                className="font-mono text-[10px] text-text-dim border border-text-dim/20 px-2 py-1"
              >
                {detail}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
