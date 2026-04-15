"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { CERTIFICATIONS } from "@/lib/data";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function CertificationsSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const featured = CERTIFICATIONS[0];
  const upcoming = CERTIFICATIONS.slice(1);

  return (
    <section className="py-24 md:py-32 px-6 max-w-5xl mx-auto">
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
            04. CERTIFICATIONS
          </h2>
          <div className="section-header-line" />
        </div>

        {/* Featured Certification */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="card-glow bg-bg-card p-6 md:p-8 mb-8 relative overflow-hidden"
        >
          {/* Verified badge */}
          <div className="absolute top-4 right-4 font-mono text-[10px] text-accent-cyan border border-accent-cyan/30 bg-accent-cyan/5 px-3 py-1 tracking-[2px]">
            VERIFIED ✓
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Cisco Logo placeholder */}
            <div className="w-16 h-16 md:w-20 md:h-20 border border-accent-green/20 bg-accent-green/5 flex items-center justify-center shrink-0">
              <span className="font-orbitron font-bold text-accent-green text-lg">C</span>
            </div>

            <div className="flex-1">
              <p className="font-rajdhani font-semibold text-accent-cyan text-xs tracking-[2px] uppercase mb-1">
                {featured.issuer}
              </p>
              <h3 className="font-orbitron font-bold text-text-primary text-lg md:text-xl tracking-wider mb-3">
                {featured.name}
              </h3>
              <div className="w-16 h-[1px] bg-accent-green/30 mb-4" />

              <p className="font-mono text-xs text-text-secondary mb-4">
                Issued: {featured.year} | Credential ID: [Cisco NetAcad]
              </p>

              <p className="font-rajdhani text-text-secondary text-xs tracking-wider mb-3">
                Core competencies verified:
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {featured.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-[10px] text-accent-green flex items-center gap-1.5"
                  >
                    <span className="text-accent-green">●</span>
                    {skill}
                  </span>
                ))}
              </div>

              <a
                href={featured.credUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green text-[11px] py-2 px-5 inline-block"
                aria-label="View Cisco credential"
              >
                VIEW CREDENTIAL →
              </a>
            </div>
          </div>
        </motion.div>

        {/* Upcoming Certifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {upcoming.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              className="card-glow bg-bg-card p-5 opacity-60 hover:opacity-100 transition-opacity"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <p className="font-rajdhani text-text-dim text-xs tracking-wider uppercase mb-1">
                    {cert.issuer}
                  </p>
                  <h4 className="font-orbitron font-bold text-text-secondary text-sm tracking-wider">
                    {cert.name}
                  </h4>
                </div>
                <span
                  className={`font-mono text-[9px] tracking-[2px] px-2 py-1 border whitespace-nowrap ${
                    cert.status === "IN PROGRESS"
                      ? "text-accent-orange border-accent-orange/30"
                      : "text-text-dim border-text-dim/30"
                  }`}
                >
                  {cert.status}
                </span>
              </div>
              <p className="font-mono text-[10px] text-text-dim">
                Target: {cert.year}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
