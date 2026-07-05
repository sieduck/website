"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-6"
    >
      <nav
        aria-label="Main navigation"
        className={`flex h-12 items-center gap-2 rounded-full border border-border px-2 shadow-lg shadow-foreground/5 transition-colors duration-300 ${
          scrolled ? "bg-muted/70 backdrop-blur-md" : "bg-muted"
        }`}
      >
        <a
          href="#top"
          className="cursor-pointer rounded-full px-4 py-2 font-heading text-base font-bold tracking-tight"
        >
          sie<span className="text-accent-deep">duck</span>
        </a>

        <span aria-hidden className="h-5 w-px bg-border" />

        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="cursor-pointer rounded-full px-4 py-2 text-sm text-foreground transition-colors hover:bg-accent-deep hover:text-white"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
