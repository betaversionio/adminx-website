"use client";
import { motion } from "framer-motion";
import { GlowingEffect } from "@/components/aceternity";

const features = [
  {
    title: "Extension Marketplace",
    description:
      "Install extensions like VS Code. Auth, analytics, payments, logging - everything is just one click away.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.39 48.39 0 01-4.163-.3c.186 1.613.293 3.25.315 4.907a.656.656 0 01-.658.663v0c-.355 0-.676-.186-.959-.401a1.647 1.647 0 00-1.003-.349c-1.036 0-1.875 1.007-1.875 2.25s.84 2.25 1.875 2.25c.369 0 .713-.128 1.003-.349.283-.215.604-.401.959-.401v0c.31 0 .555.26.532.57a48.039 48.039 0 01-.642 5.056c1.518.19 3.058.309 4.616.354a.64.64 0 00.657-.643v0c0-.355-.186-.676-.401-.959a1.647 1.647 0 01-.349-1.003c0-1.035 1.008-1.875 2.25-1.875 1.243 0 2.25.84 2.25 1.875 0 .369-.128.713-.349 1.003-.215.283-.4.604-.4.959v0c0 .333.277.599.61.58a48.1 48.1 0 005.427-.63 48.05 48.05 0 00.582-4.717.532.532 0 00-.533-.57v0c-.355 0-.676.186-.959.401-.29.221-.634.349-1.003.349-1.035 0-1.875-1.007-1.875-2.25s.84-2.25 1.875-2.25c.37 0 .713.128 1.003.349.283.215.604.401.96.401v0a.656.656 0 00.658-.663 48.422 48.422 0 00-.37-5.36c-1.886.342-3.81.574-5.766.689a.578.578 0 01-.61-.58v0z" />
      </svg>
    ),
    area: "md:[grid-area:1/1/2/7]",
  },
  {
    title: "Data Sovereignty",
    description:
      "Your data stays in your database. No third-party storage, no vendor lock-in.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    area: "md:[grid-area:1/7/2/13]",
  },
  {
    title: "Vendor Agnostic",
    description:
      "Switch providers without code changes. Mixpanel to Amplitude? Just swap the extension.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    area: "md:[grid-area:2/1/3/5]",
  },
  {
    title: "TypeScript First",
    description:
      "Type-safe APIs, autocomplete everywhere, catch errors before runtime.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    area: "md:[grid-area:2/5/3/9]",
  },
  {
    title: "Blazing Fast",
    description:
      "Built on Vite. Instant HMR, lazy loading, and optimized bundles.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    area: "md:[grid-area:2/9/3/13]",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-white py-24 dark:bg-neutral-950 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <h2 className="text-base font-semibold leading-7" style={{ color: "rgb(44, 109, 255)" }}>
            Everything you need
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Build faster, ship sooner
          </p>
          <p className="mt-6 text-lg leading-8 text-neutral-600 dark:text-neutral-400">
            AdminX ships motion-ready components, glows, and dots so your admin feels intentional out of the box.
          </p>
        </motion.div>

        {/* Features grid with glowing effect */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${feature.area}`}
            >
              <div className="group relative h-full rounded-2xl border border-neutral-200/70 bg-gradient-to-br from-white via-white to-neutral-50 p-2 shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl dark:border-neutral-800 dark:from-neutral-900 dark:via-neutral-950 dark:to-black">
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2C6DFF0d] via-transparent to-[#6EE7FF14] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:from-[#2C6DFF22] dark:to-[#6EE7FF22]" />
                <GlowingEffect spread={48} glow={false} disabled={false} proximity={72} inactiveZone={0.01} borderWidth={2} />
                <div className="relative flex h-full flex-col gap-5 rounded-xl bg-white/90 p-6 backdrop-blur dark:bg-neutral-950/80">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2C6DFF]/15 via-[#6EE7FF]/10 to-transparent ring-1 ring-neutral-200 dark:ring-neutral-800"
                      style={{ color: "rgb(44, 109, 255)" }}
                    >
                      {feature.icon}
                    </div>
                    <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-600 shadow-sm dark:bg-white/10 dark:text-neutral-200">
                      Core
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                  <div className="mt-auto h-px w-full bg-gradient-to-r from-transparent via-neutral-200 to-transparent dark:via-neutral-800" />
                  <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    <div className="h-2 w-2 rounded-full bg-emerald-400/80" />
                    Optimized for light & dark out of the box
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
