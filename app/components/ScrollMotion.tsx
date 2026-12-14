"use client";

import { useEffect } from "react";

export default function ScrollMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = document.querySelectorAll("[data-reveal]");

    // Reveal anything already on screen immediately, so it never flashes hidden.
    const viewportBottom = window.innerHeight;
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < viewportBottom) element.setAttribute("data-revealed", "static");
    });

    // Only hide not-yet-revealed elements once JS is running, so content stays visible without it.
    root.setAttribute("data-motion", "");

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });

    elements.forEach((element) => {
      if (!element.hasAttribute("data-revealed")) observer.observe(element);
    });

    return () => {
      observer.disconnect();
      root.removeAttribute("data-motion");
    };
  }, []);

  return null;
}
