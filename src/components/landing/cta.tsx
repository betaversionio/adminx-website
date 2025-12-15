"use client";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="cta" className="bg-white dark:bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative isolate overflow-hidden rounded-3xl bg-neutral-900 dark:bg-neutral-950 px-6 py-24 text-center shadow-2xl sm:px-16"
        >
          {/* Background gradient */}
          <div className="absolute -top-24 right-0 -z-10 transform-gpu blur-3xl" aria-hidden="true">
            <div
              className="aspect-[1404/767] w-[87.75rem] opacity-25"
              style={{
                background: "linear-gradient(to right, rgb(44, 109, 255), rgb(80, 140, 255))",
                clipPath:
                  "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
              }}
            />
          </div>

          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to build your admin panel?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-neutral-300">
            Get started with AdminX today and ship your admin panel in minutes, not weeks.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-4">
            <button className="inline-flex h-12 items-center justify-center rounded-lg bg-white px-8 text-sm font-semibold text-neutral-900 shadow-sm transition-all hover:bg-neutral-100">
              Get Started
            </button>
            <button className="inline-flex h-12 items-center justify-center rounded-lg border border-white/20 px-8 text-sm font-semibold text-white transition-all hover:bg-white/10">
              View Documentation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
