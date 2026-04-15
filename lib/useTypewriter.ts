"use client";
import { useState, useEffect, useCallback } from "react";

export function useTypewriter(strings: string[], speed = 60, deleteSpeed = 40, pauseTime = 2000) {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentString = strings[currentIndex];

    if (!isDeleting) {
      setDisplayText(currentString.substring(0, displayText.length + 1));
      if (displayText === currentString) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return pauseTime;
      }
      return speed;
    } else {
      setDisplayText(currentString.substring(0, displayText.length - 1));
      if (displayText === "") {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % strings.length);
        return speed;
      }
      return deleteSpeed;
    }
  }, [displayText, currentIndex, isDeleting, strings, speed, deleteSpeed, pauseTime]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      tick();
    }, tick());
    return () => clearTimeout(timeout);
  }, [tick]);

  return displayText;
}
