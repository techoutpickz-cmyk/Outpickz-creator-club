"use client";

import { useEffect } from "react";

// Reveal each element once, when it reaches the viewport. Elements remain
// visible without JavaScript, with reduced motion, or without observer support.
export default function useScrollReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(root.querySelectorAll("[data-cc-reveal]"));
    let observer;
    let nextStepStart = 0;

    function reset() {
      observer?.disconnect();
      nextStepStart = 0;
      elements.forEach((element) => {
        element.removeAttribute("data-cc-reveal-state");
        element.style.removeProperty("--cc-reveal-delay");
      });
    }

    function start() {
      reset();
      if (motion.matches) return;

      observer = new IntersectionObserver((entries) => {
        // Keep the original reading order even when multiple elements enter
        // together (for example, the five staircase steps on a large screen).
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => elements.indexOf(a.target) - elements.indexOf(b.target));
        const groupCounts = new Map();
        const now = performance.now();

        visible.forEach(({ target }) => {
          const group = target.dataset.ccReveal;
          const index = groupCounts.get(group) || 0;
          groupCounts.set(group, index + 1);
          let delay = Math.min(index * 140, 700);
          if (group === "step") {
            // Preserve the stagger across separate observer callbacks, too.
            const scheduled = Math.max(now, nextStepStart);
            delay = Math.round(scheduled - now);
            nextStepStart = scheduled + 480;
          }
          target.style.setProperty("--cc-reveal-delay", `${delay}ms`);
          target.dataset.ccRevealState = "visible";
          observer.unobserve(target);
        });
      }, { threshold: 0.22, rootMargin: "0px 0px -8% 0px" });

      elements.forEach((element) => {
        // Don't hide content already above the viewport (e.g. history restore).
        if (element.getBoundingClientRect().bottom <= 0) return;
        element.dataset.ccRevealState = "pending";
        observer.observe(element);
      });
    }

    start();
    motion.addEventListener("change", start);
    return () => {
      motion.removeEventListener("change", start);
      reset();
    };
  }, [rootRef]);
}
