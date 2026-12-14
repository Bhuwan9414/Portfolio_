"use client";

import { useEffect, useState } from "react";

const navigation = [
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Skills", "skills"],
  ["Contact", "contact"],
] as const;

export default function Header() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    // A section counts as current once it crosses a line ~35% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 120) setActive(null);
      else if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) setActive("contact");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled || undefined}>
      <nav aria-label="Main navigation" className="site-shell header-nav">
        <a href="#top" className="brand">
          <span aria-hidden="true" className="brand-mark">BS</span>
          <span>Bhuwan Suthar</span>
        </a>
        <ul className="nav-links">
          {navigation.map(([label, id]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
