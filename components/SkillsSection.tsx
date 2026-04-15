"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import SkillBar from "./SkillBar";
import { SKILLS, SKILL_CATEGORIES, TECH_PILLS } from "@/lib/data";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function SkillsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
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
            02. SKILLS
          </h2>
          <div className="section-header-line" />
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + ci * 0.1, duration: 0.5 }}
              className="card-glow bg-bg-card p-5"
            >
              <h3 className="font-rajdhani font-semibold text-accent-cyan text-xs tracking-[2px] mb-4 pb-2 border-b border-accent-cyan/20">
                {cat.title}
              </h3>
              <ul className="space-y-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="font-mono text-xs text-text-secondary flex items-center gap-2"
                  >
                    <span className="text-accent-green text-[10px]">▸</span>
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Skill Bars */}
        <div className="max-w-3xl mx-auto space-y-5 mb-12">
          {SKILLS.map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              percent={skill.percent}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        {/* Tech Pills */}
        <div className="flex flex-wrap justify-center gap-3">
          {TECH_PILLS.map((pill) => (
            <span
              key={pill}
              className="font-mono text-[11px] text-accent-green border border-accent-green/20 bg-accent-green/5 px-4 py-2 tracking-wider hover:bg-accent-green hover:text-black transition-all duration-300 cursor-none"
            >
              {pill}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
