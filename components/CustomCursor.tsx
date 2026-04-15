"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    setIsVisible(true);

    const mousePos = { x: 0, y: 0 };
    const ringPos = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.closest("input") ||
        target.closest("textarea")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    let rafId: number;
    const animateRing = () => {
      ringPos.x += (mousePos.x - ringPos.x) * 0.15;
      ringPos.y += (mousePos.y - ringPos.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.x - 16}px, ${ringPos.y - 16}px)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    animateRing();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[99999] pointer-events-none"
        style={{
          width: isHovering ? 0 : 10,
          height: isHovering ? 0 : 10,
          backgroundColor: "#00ff41",
          borderRadius: "50%",
          transition: "width 0.2s, height 0.2s",
          willChange: "transform",
        }}
      />
      {/* Outer ring with crosshairs */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[99998] pointer-events-none"
        style={{
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          border: `1px solid ${isHovering ? "rgba(0,255,65,0.6)" : "rgba(0,255,65,0.4)"}`,
          borderRadius: "50%",
          backgroundColor: isHovering ? "rgba(0,255,65,0.1)" : "transparent",
          transition: "width 0.3s, height 0.3s, background-color 0.3s, border-color 0.3s",
          willChange: "transform",
        }}
      >
        {/* Crosshairs */}
        {!isHovering && (
          <>
            <span className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-[1px] h-[5px] bg-accent-green opacity-50" />
            <span className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-[1px] h-[5px] bg-accent-green opacity-50" />
            <span className="absolute left-[-6px] top-1/2 -translate-y-1/2 w-[5px] h-[1px] bg-accent-green opacity-50" />
            <span className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-[5px] h-[1px] bg-accent-green opacity-50" />
          </>
        )}
      </div>
    </>
  );
}
