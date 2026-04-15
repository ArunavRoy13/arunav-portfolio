"use client";
import { useState, FormEvent } from "react";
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

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [formState, setFormState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("sending");

    try {
      const res = await fetch("https://formspree.io/f/xovdpqbo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setFormState("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 max-w-3xl mx-auto">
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
            06. CONTACT
          </h2>
          <div className="section-header-line" />
        </div>

        {/* Contact Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <TerminalWindow filename="~/contact/reach_out.sh">
            <div className="space-y-2 mb-6">
              <p className="text-accent-green">
                {"> "}Initializing secure connection...
              </p>
              <p className="text-accent-cyan">
                {"> "}Connection established. You may proceed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="text-accent-green shrink-0">$ enter --name</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="// your_name"
                  required
                  className="flex-1 bg-transparent border-b border-accent-green/30 text-text-primary font-mono text-sm py-1 px-2 outline-none focus:border-accent-green transition-colors placeholder:text-text-dim"
                  aria-label="Your name"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-accent-green shrink-0">$ enter --email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="// your@email.com"
                  required
                  className="flex-1 bg-transparent border-b border-accent-green/30 text-text-primary font-mono text-sm py-1 px-2 outline-none focus:border-accent-green transition-colors placeholder:text-text-dim"
                  aria-label="Your email"
                />
              </div>

              <div className="flex items-start gap-2">
                <span className="text-accent-green shrink-0 mt-1">$ enter --msg</span>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="// your_message"
                  required
                  rows={3}
                  className="flex-1 bg-transparent border-b border-accent-green/30 text-text-primary font-mono text-sm py-1 px-2 outline-none focus:border-accent-green transition-colors resize-none placeholder:text-text-dim"
                  aria-label="Your message"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="bg-accent-green text-black font-rajdhani font-semibold text-sm tracking-[2px] px-6 py-3 hover:bg-accent-cyan transition-colors disabled:opacity-50 cursor-none"
                  aria-label="Send message"
                >
                  {formState === "sending" ? "SENDING..." : "SEND MESSAGE ▶"}
                </button>
              </div>

              {formState === "sent" && (
                <p className="text-accent-green font-mono text-xs mt-2">
                  {"> "}MESSAGE SENT. AWAITING RESPONSE...
                </p>
              )}
              {formState === "error" && (
                <p className="text-accent-red font-mono text-xs mt-2">
                  {"> "}ERROR: TRANSMISSION FAILED. TRY AGAIN.
                </p>
              )}
            </form>
          </TerminalWindow>
        </motion.div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 font-mono text-xs text-accent-cyan border border-accent-cyan/30 px-5 py-3 hover:bg-accent-cyan/10 transition-all tracking-wider"
            aria-label="LinkedIn profile"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 font-mono text-xs text-text-primary border border-text-secondary/30 px-5 py-3 hover:bg-text-secondary/10 transition-all tracking-wider"
            aria-label="GitHub profile"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href={`mailto:${PERSONAL.email}`}
            className="flex items-center justify-center gap-2 font-mono text-xs text-accent-green border border-accent-green/30 px-5 py-3 hover:bg-accent-green/10 transition-all tracking-wider"
            aria-label="Send email"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {PERSONAL.email}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
