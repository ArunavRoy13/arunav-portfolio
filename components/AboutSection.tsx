"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import TerminalWindow from "./TerminalWindow";
import { PERSONAL } from "@/lib/data";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

const stats = [
  { value: "4", label: "YEARS", sub: "PROGRAM" },
  { value: "1", label: "CERT", sub: "CISCO NA" },
  { value: "100%", label: "DEDICATED", sub: "" },
  { value: "OPEN", label: "TO HIRE", sub: "" },
];

const interests = ["SOC ANALYST", "THREAT ANALYSIS", "NETWORK SECURITY"];

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="about" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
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
            01. ABOUT
          </h2>
          <div className="section-header-line" />
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Terminal - 3 cols */}
          <div className="lg:col-span-3">
            <TerminalWindow filename="~/arunav-roy/profile.sh">
              <div className="space-y-1">
                <p className="text-text-secondary">
                  <span className="text-accent-green">$</span> cat about.txt
                </p>
                <p className="text-text-dim mt-3 mb-1">&nbsp;</p>
                <p>
                  <span className="text-accent-cyan">{"> "}NAME:</span>{" "}
                  <span className="text-text-primary ml-4">{PERSONAL.name}</span>
                </p>
                <p>
                  <span className="text-accent-cyan">{"> "}LOCATION:</span>{" "}
                  <span className="text-text-primary ml-1">{PERSONAL.location}</span>
                </p>
                <p>
                  <span className="text-accent-cyan">{"> "}DEGREE:</span>{" "}
                  <span className="text-text-primary ml-3">
                    B.Tech Cyber Security (2023–2027)
                  </span>
                </p>
                <p>
                  <span className="text-accent-cyan">{"> "}ROLE:</span>{" "}
                  <span className="text-text-primary ml-5">{PERSONAL.subtitle}</span>
                </p>
                <p>
                  <span className="text-accent-cyan">{"> "}STATUS:</span>{" "}
                  <span className="text-accent-green ml-3">{PERSONAL.status}</span>
                </p>

                <p className="text-text-dim mt-4 mb-1">&nbsp;</p>
                <p className="text-text-secondary">
                  <span className="text-accent-green">$</span> cat mission.txt
                </p>
                <p className="text-text-dim mt-3 mb-1">&nbsp;</p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"I'm building a strong foundation in network"}
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"security, ethical hacking, threat analysis,"}
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"and incident response."}
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"I want to understand how attacks happen,"}
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"how systems are secured, and how real-world"}
                </p>
                <p className="text-text-primary">
                  <span className="text-accent-cyan">{"> "}</span>
                  {"security incidents are handled."}
                </p>

                <p className="text-text-dim mt-4">&nbsp;</p>
                <p className="text-text-secondary">
                  <span className="text-accent-green">$</span>{" "}
                  <span className="terminal-cursor" />
                </p>
              </div>
            </TerminalWindow>
          </div>

          {/* Stats Grid - 2 cols */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="card-glow bg-bg-card p-5 text-center border-t-2 border-t-accent-green"
                >
                  <p className="font-orbitron font-bold text-2xl sm:text-3xl text-accent-green mb-1">
                    {stat.value}
                  </p>
                  <p className="font-rajdhani font-semibold text-text-secondary text-xs tracking-[2px] uppercase">
                    {stat.label}
                  </p>
                  {stat.sub && (
                    <p className="font-mono text-[10px] text-text-dim mt-1">
                      {stat.sub}
                    </p>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Interest tags */}
            <div className="flex flex-wrap gap-3 mt-2">
              {interests.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] text-accent-green border border-accent-green/20 bg-accent-green/5 px-3 py-1.5 tracking-wider hover:bg-accent-green hover:text-black transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
