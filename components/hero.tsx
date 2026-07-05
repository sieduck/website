"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Grid background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_right,oklch(0.376_0.0225_64.3434_/_0.08)_1px,transparent_1px),linear-gradient(to_bottom,oklch(0.376_0.0225_64.3434_/_0.08)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black_30%,transparent_100%)]"
      />
      {/* Warm glow */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[-20%] h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[128px]"
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto flex max-w-content flex-col items-center text-center"
      >
        <motion.h1
          variants={item}
          className="font-heading text-6xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
        >
          sie<span className="text-accent">duck</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-xl text-balance text-sm leading-relaxed text-secondary sm:text-base"
        >
          Data Science student @ Unimelb building toward industry-standard AI
          engineering — currently deep in RAG evaluation, with agentic systems
          next on the roadmap.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg bg-accent-deep px-7 text-sm font-medium text-white shadow-md transition-colors hover:bg-accent-deep/90"
          >
            View projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg border border-border bg-card px-7 text-sm font-medium text-foreground transition-colors hover:border-accent"
          >
            Get in touch
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
