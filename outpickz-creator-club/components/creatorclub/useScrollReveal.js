"use client";

import { useEffect } from "react";

// Same keyframes as Dropshipping's ScrollAnimations.js.
const effects = {
  // CTA row: fade only, so buttons do not slide or jump during entrance.
  fade: [
    { opacity: 0.15 },
    { opacity: 1 },
  ],

  /* Fade and slide from bottom */

  rise: [
    {
      opacity: 0.15,
      transform: "translateY(42px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Slide from left */

  fromLeft: [
    {
      opacity: 0.15,
      transform: "translateX(-32px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Slide from right */

  fromRight: [
    {
      opacity: 0.15,
      transform: "translateX(32px)",
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  /* Card reveal with soft bounce */

  card: [
    {
      opacity: 0.15,
      transform: "translateY(36px) scale(0.92)",
    },
    {
      opacity: 1,
      transform: "translateY(-4px) scale(1.015)",
      offset: 0.8,
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],

  // Mobile journey: distinct horizontal slide, with no bounce or scaling.
  mobileStep: [
    { opacity: 0.2, transform: "translateX(-32px)" },
    { opacity: 1, transform: "none" },
  ],

  /* Hero image cinematic zoom */

  heroImage: [
    {
      transform: "scale(1.13)",
    },
    {
      transform: "scale(1)",
    },
  ],

  /* Image curtain reveal */

  wipe: [
    {
      opacity: 0.35,
      clipPath: "inset(0 100% 0 0)",
    },
    {
      opacity: 1,
      clipPath: "inset(0 0 0 0)",
    },
  ],

  /* Zoom and pop effect */

  pop: [
    {
      opacity: 0.25,
      transform: "scale(0.78)",
    },
    {
      opacity: 1,
      transform: "scale(1.045)",
      offset: 0.72,
    },
    {
      opacity: 1,
      transform: "none",
    },
  ],
};

// Creator Club selectors, mapped to the Dropshipping animation effects.
const groups = [
  [".about-panel h2", "rise", 0],
  [".about-panel > p", "fromRight", 0],

  [".cc-journey-heading", "rise", 0],
  [".cc-journey-steps .cc-journey-step", "card", 140],

  ["#benefits-heading", "rise", 0],
  [".cc-rewards-photo", "wipe", 0],
  [".cc-rewards-feature-copy", "fromRight", 0],
  [".cc-rewards-grid .cc-rewards-card", "card", 140],

  [".cc-categories-heading", "rise", 0],
  [".cc-categories-grid .cc-category", "card", 140],

  [".who-photo", "wipe", 0],
  [".who-copy", "fromRight", 0],

  [".expect-section .section-heading", "rise", 0],
  [".expect-content li", "fromLeft", 110],
  [".plant-image", "wipe", 0],

  ["#content-formats .section-heading", "rise", 0],
  [".format-grid .format-card", "card", 140],

  ["#faq .section-heading", "rise", 0],
  [".faq-accordion .faq-item", "rise", 100],
  [".faq-contact", "rise", 0],

  [".apply-panel h2, .apply-panel p", "rise", 130],
  [".apply-panel > .button", "pop", 0],
];

export default function useScrollReveal(mainRef) {
  useEffect(() => {
    const main = mainRef.current;
    if (
      !main ||
      !("IntersectionObserver" in window) ||
      typeof Element.prototype.animate !== "function"
    ) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const mobile = window.matchMedia("(max-width: 600px)").matches;
    // Matches the existing mobile hero and vertical journey CSS breakpoint.
    const mobileLayout = window.matchMedia("(max-width: 820px)").matches;
    const running = new Set();
    const targets = new Map();
    const stepOrder = new Map();
    let nextStepStart = 0;

    function play(element, effect, delay = 0, duration = 850) {
      if (motion.matches) return;
      if (mobile && (effect === "fromLeft" || effect === "fromRight")) {
        effect = "rise";
      }

      const animation = element.animate(effects[effect], {
        duration,
        delay,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "backwards",
      });

      running.add(animation);
      const remove = () => running.delete(animation);
      animation.onfinish = remove;
      animation.oncancel = remove;
    }

    // Hero copy: same 850 ms rise and 130 ms staggering.
    main
      .querySelectorAll(".hero-copy > .eyebrow, .hero-copy > h1, .hero-copy > .hero-description")
      .forEach((element, index) => play(element, "rise", index * 130, 850));

    // Keep both hero buttons in their final layout from the start.
    // Fade them together, alongside the description, without translation.
    const heroActions = main.querySelector(".hero-copy > .hero-actions");
    if (heroActions) play(heroActions, "fade", 260, 850);

    // Desktop keeps the original cinematic zoom. Mobile uses CSS fade only,
    // so the image never scales into the gap beneath the CTA row.
    const heroImage = main.querySelector(".hero-photo img");
    if (heroImage && !mobileLayout) play(heroImage, "heroImage", 0, 1350);

    groups.forEach(([selector, effect, stagger]) => {
      main.querySelectorAll(selector).forEach((element, index) => {
        if (mobileLayout && selector === ".cc-journey-steps .cc-journey-step") {
          // Never dim items already above the viewport on history restoration.
          if (element.getBoundingClientRect().bottom <= 0) return;
          stepOrder.set(element, index);
          element.setAttribute("data-cc-mobile-step", "pending");
          return;
        }
        targets.set(element, {
          effect,
          delay: mobile ? 0 : Math.min(index * stagger, 560),
        });
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          const settings = targets.get(target);
          if (!settings) return;
          targets.delete(target);

          play(
            target,
            settings.effect,
            settings.delay,
            settings.effect === "wipe" ? 1100 : 850,
          );
        });
      },
      { threshold: 0.06 },
    );

    targets.forEach((_, element) => observer.observe(element));

    // A dedicated observer makes the phone/tablet journey animation visible
    // at the moment each card is actually in view, instead of too early.
    const stepObserver = mobileLayout
      ? new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter(({ isIntersecting, intersectionRatio, target }) =>
                isIntersecting && intersectionRatio >= 0.22 && stepOrder.has(target))
              .sort((a, b) => stepOrder.get(a.target) - stepOrder.get(b.target));

            const now = performance.now();
            visible.forEach(({ target }) => {
              stepObserver.unobserve(target);
              stepOrder.delete(target);

              // Preserve the sequence across observer callbacks, but cap the
              // wait when the user scrolls quickly.
              const scheduled = Math.min(
                Math.max(now, nextStepStart),
                now + 480,
              );
              const delay = Math.round(scheduled - now);
              nextStepStart = scheduled + 160;

              // The animation's backwards fill matches the pending frame;
              // clearing the attribute does not create a visual jump.
              play(target, "mobileStep", delay, 740);
              target.removeAttribute("data-cc-mobile-step");
            });
          },
          { threshold: 0.22, rootMargin: "0px 0px -5% 0px" },
        )
      : null;

    stepOrder.forEach((_, element) => stepObserver?.observe(element));

    const stop = () => {
      observer.disconnect();
      stepObserver?.disconnect();
      stepOrder.forEach((_, element) => {
        element.removeAttribute("data-cc-mobile-step");
      });
      stepOrder.clear();
      running.forEach((animation) => animation.cancel());
      running.clear();
      targets.clear();
    };

    const onMotionChange = (event) => {
      if (event.matches) stop();
    };

    motion.addEventListener("change", onMotionChange);
    return () => {
      stop();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [mainRef]);
}
