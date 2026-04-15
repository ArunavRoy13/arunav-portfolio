"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import TimelineItem from "./TimelineItem";
import { EDUCATION } from "@/lib/data";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function EducationSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="education" className="py-24 md:py-32 px-6 max-w-4xl mx-auto">
      <motion.div
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Section Header */}
        <div className="section-header">
          <div className="section-header-line section-header-line-right" />
          <h2 className="font-orbitron font-bold text-accent-green text-sm tracking-[4px] whitespace-nowrap">
            03. EDUCATION
          </h2>
          <div className="section-header-line" />
        </div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          {EDUCATION.map((edu, i) => (
            <TimelineItem
              key={edu.degree}
              year={edu.year}
              degree={edu.degree}
              institution={edu.institution}
              location={edu.location}
              status={edu.status}
              details={edu.details}
              index={i}
              inView={inView}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
