"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const hasLoaded = sessionStorage.getItem("portfolio-loaded");
    if (hasLoaded) {
      setIsLoading(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);

    const timer = setTimeout(() => {
      setIsLoading(false);
      sessionStorage.setItem("portfolio-loaded", "true");
    }, 1800);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100000] bg-bg-primary flex flex-col items-center justify-center"
          exit={{ opacity: 0, filter: "blur(10px)", y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <p className="font-orbitron text-accent-green text-sm tracking-[4px] mb-8">
              INITIALIZING...
            </p>

            <div className="space-y-3 font-mono text-xs text-text-secondary mb-8">
              <p className={progress > 20 ? "text-accent-green" : ""}>
                {"> "}LOADING PROFILE...........{" "}
                <span className="text-accent-green">
                  {progress > 20 ? "DONE" : ""}
                </span>
              </p>
              <p className={progress > 50 ? "text-accent-green" : ""}>
                {"> "}DECRYPTING ASSETS.........{" "}
                <span className="text-accent-green">
                  {progress > 50 ? "DONE" : ""}
                </span>
              </p>
              <p className={progress > 80 ? "text-accent-green" : ""}>
                {"> "}ESTABLISHING SECURE CHANNEL...{" "}
                <span className="text-accent-green">
                  {progress > 80 ? "DONE" : ""}
                </span>
              </p>
            </div>

            <div className="w-64 h-1 bg-bg-elevated rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-accent-green load-bar"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  boxShadow: "0 0 10px rgba(0,255,65,0.5)",
                }}
              />
            </div>
            <p className="font-mono text-xs text-text-dim mt-3 tracking-widest">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
