"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import MatrixRain from "./MatrixRain";
import { useTypewriter } from "@/lib/useTypewriter";
import { PERSONAL, TYPEWRITER_ROLES } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 2.0 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

export default function HeroSection() {
  const typedText = useTypewriter(TYPEWRITER_ROLES, 60, 40, 2000);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    // Initial glitch
    setGlitchActive(true);
    const initialTimeout = setTimeout(() => setGlitchActive(false), 400);

    // Periodic glitch
    const interval = setInterval(
      () => {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 400);
      },
      8000 + Math.random() * 7000
    );

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Matrix Rain Background */}
      <MatrixRain />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,255,65,0.05) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Status Badge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.2, duration: 0.5 }}
        className="absolute top-24 left-6 md:left-12 z-10 status-badge font-mono flex items-center gap-3"
      >
        <span className="pulse-dot" />
        <span className="text-accent-green">ONLINE</span>
        <span className="text-text-dim">|</span>
        <span className="text-text-secondary">THREAT:</span>
        <span className="text-accent-orange">ELEVATED</span>
      </motion.div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.p
          variants={itemVariants}
          className="font-mono text-accent-cyan text-xs tracking-[3px] mb-6"
        >
          {"// INITIALIZING PROFILE..."}
        </motion.p>

        {/* Name */}
        <motion.div variants={itemVariants}>
          <h1
            className={`glitch-text font-orbitron font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none mb-2 ${
              glitchActive ? "glitch-active" : ""
            }`}
            data-text="ARUNAV"
          >
            <span className="text-text-primary">ARUNAV</span>
          </h1>
          <h1
            className={`glitch-text font-orbitron font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider leading-none mb-6 ${
              glitchActive ? "glitch-active" : ""
            }`}
            data-text="ROY"
          >
            <span className="text-text-primary">ROY</span>
          </h1>
        </motion.div>

        {/* Typewriter */}
        <motion.div
          variants={itemVariants}
          className="font-mono text-accent-green text-sm sm:text-base md:text-lg mb-6 h-8"
        >
          <span className="text-text-dim">{"> "}</span>
          {typedText}
          <span className="terminal-cursor" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="font-rajdhani text-text-secondary text-base sm:text-lg tracking-wide mb-10"
        >
          {PERSONAL.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-green"
            aria-label="Explore projects section"
          >
            EXPLORE MY WORK
          </button>
          <a
            href="/cv-arunav-roy.pdf"
            download
            className="btn-cyan inline-block text-center"
            aria-label="Download CV"
          >
            DOWNLOAD CV
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-text-dim text-lg"
          >
            ↓
          </motion.span>
          <span className="font-mono text-[10px] text-text-dim tracking-[4px]">
            SCROLL TO ACCESS
          </span>
        </motion.div>
      </motion.div>

      {/* Bottom loading bar decoration */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 font-mono text-[10px] text-text-dim"
      >
        <div className="w-40 h-1 bg-bg-elevated overflow-hidden rounded-full">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "67%" }}
            transition={{ delay: 3, duration: 1.5, ease: "easeOut" as const }}
            className="h-full bg-accent-green rounded-full"
            style={{ boxShadow: "0 0 8px rgba(0,255,65,0.4)" }}
          />
        </div>
        <span className="tracking-[2px]">67% SKILL LOADING...</span>
      </motion.div>
    </section>
  );
}
