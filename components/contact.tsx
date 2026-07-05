"use client";

import { motion } from "framer-motion";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border">
      {/* Bottom glow */}
      <div
        aria-hidden
        className="absolute bottom-[-40%] left-1/2 h-[24rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
      />
      <div className="relative mx-auto max-w-content px-6 py-24 text-center sm:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            Contact
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            Available for Machine Learning / AI internships
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-secondary sm:text-base">
            Remote or on-site — happy to talk projects, research, or roles.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.a
              href="mailto:rzsyed1234@gmail.com"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex h-12 cursor-pointer items-center justify-center rounded-lg bg-accent-deep px-7 text-sm font-medium text-white shadow-md transition-colors hover:bg-accent-deep/90"
            >
              rzsyed1234@gmail.com
            </motion.a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 text-secondary">
            <a
              href="https://github.com/sieduck"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="cursor-pointer p-2 transition-colors hover:text-foreground"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.05.78 2.13v3.16c0 .3.21.67.8.55A11.52 11.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>

      <footer className="relative border-t border-border">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-secondary sm:flex-row">
          <p>© 2026 Sieduck. Built with Next.js, Tailwind CSS & Framer Motion.</p>
          <a href="#top" className="cursor-pointer transition-colors hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
