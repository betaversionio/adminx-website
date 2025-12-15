"use client";
import { motion } from "framer-motion";

const logos = [
  { name: "Vercel", width: 100 },
  { name: "Stripe", width: 80 },
  { name: "Notion", width: 90 },
  { name: "Linear", width: 80 },
  { name: "Figma", width: 70 },
  { name: "Discord", width: 100 },
];

export function Logos() {
  return (
    <section className="border-y border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm font-medium text-neutral-500 dark:text-neutral-400"
        >
          Trusted by developers at
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="text-2xl font-bold text-neutral-300 dark:text-neutral-700"
              style={{ width: logo.width }}
            >
              {logo.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
