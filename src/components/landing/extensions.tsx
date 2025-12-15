"use client";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const extensions = [
  {
    title: "Authentication",
    description: "Drop-in auth with OTP, SSO, and RBAC baked in.",
    badge: "Security",
    gradient: "from-[#2C6DFF]/90 via-[#2C6DFF]/40 to-transparent",
  },
  {
    title: "Analytics",
    description: "Plug Mixpanel, PostHog, or Amplitude without rewrites.",
    badge: "Insights",
    gradient: "from-[#6EE7FF]/80 via-[#2C6DFF]/30 to-transparent",
  },
  {
    title: "Payments",
    description: "Stripe and LemonSqueezy modules with PCI-safe defaults.",
    badge: "Revenue",
    gradient: "from-[#FF8EC7]/90 via-[#2C6DFF]/30 to-transparent",
  },
];

export function Extensions() {
  return (
    <section className="relative overflow-hidden bg-neutral-50 py-24 dark:bg-neutral-950 sm:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-70 blur-3xl">
        <div className="absolute left-1/4 top-10 h-64 w-64 rounded-full bg-[#2C6DFF]/30" />
        <div className="absolute right-10 top-20 h-52 w-52 rounded-full bg-[#6EE7FF]/25" />
        <div className="absolute bottom-10 left-1/3 h-60 w-60 rounded-full bg-[#FF8EC7]/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-neutral-200/60 bg-white/70 px-4 py-2 text-xs font-medium text-neutral-600 shadow-sm backdrop-blur dark:border-neutral-800/60 dark:bg-neutral-900/70 dark:text-neutral-300">
            Extension-first platform
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Swap capabilities like VS Code extensions
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-neutral-600 dark:text-neutral-400">
            Install only what you need. AdminX keeps your codebase lean while unlocking enterprise features in minutes.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {extensions.map((extension, idx) => (
            <motion.div
              key={extension.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={cn(
                "relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-xl transition-colors dark:border-neutral-800 dark:bg-neutral-900"
              )}
            >
              <div
                className={cn(
                  "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-70",
                  extension.gradient
                )}
              />
              <div className="relative flex h-full flex-col gap-4">
                <span className="inline-flex w-fit items-center rounded-full border border-white/40 bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-800 shadow-sm backdrop-blur dark:border-neutral-800/70 dark:bg-neutral-950/70 dark:text-neutral-200">
                  {extension.badge}
                </span>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
                    {extension.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {extension.description}
                  </p>
                </div>
                <div className="mt-auto flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/50 bg-white/80 shadow-sm backdrop-blur dark:border-neutral-800/80 dark:bg-neutral-950/80">
                    <svg
                      className="h-5 w-5 text-[#2C6DFF]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9.75c2.347 0 4.25-1.903 4.25-4.25S14.347 1.25 12 1.25 7.75 3.153 7.75 5.5 9.653 9.75 12 9.75z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6.5 22.75v-1.5A5.25 5.25 0 0 1 11.75 16h.5A5.25 5.25 0 0 1 17.5 21.25v1.5"
                      />
                    </svg>
                  </div>
                  <div className="text-sm text-neutral-700 dark:text-neutral-300">
                    Works with your existing stack. No lock-in.
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
