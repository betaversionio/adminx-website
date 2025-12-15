"use client";
import { motion } from "framer-motion";
import { ContainerTextFlip } from "@/components/aceternity";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white">
      {/* Spotlight effect */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.12),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.1),transparent_50%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.2),transparent_55%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.16),transparent_50%)]" />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-neutral-200/70 bg-white/80 px-4 py-1.5 text-sm text-neutral-800 shadow-lg backdrop-blur dark:border-white/15 dark:bg-white/10 dark:text-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            AdminX v1.0 is live
          </div>
        </motion.div>

        {/* Main heading with ContainerTextFlip */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl text-center text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Build admin panels
          <br />
          <span className="inline-flex items-center gap-3 mt-2">
            that are{" "}
            <ContainerTextFlip
              words={["faster", "modern", "beautiful", "extensible"]}
              interval={2500}
              textClassName="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold"
              animationDuration={500}
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 max-w-2xl text-center text-lg text-neutral-700 dark:text-neutral-300 md:text-xl"
        >
          The extensible admin panel with a VS Code-like architecture.
          Install extensions, manage your data, and ship faster than ever.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <button className="inline-flex h-12 items-center justify-center rounded-lg bg-neutral-900 px-8 text-sm font-medium text-white shadow-2xl shadow-blue-500/30 transition-all hover:-translate-y-[1px] hover:shadow-blue-400/40 dark:bg-white dark:text-neutral-900">
            Get Started
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
          <button className="inline-flex h-12 items-center justify-center rounded-lg border border-neutral-200 bg-white px-8 text-sm font-medium text-neutral-900 transition-all hover:bg-neutral-50 dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
            <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            Star on GitHub
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 w-full max-w-5xl"
        >
          <div className="relative rounded-xl border border-neutral-200 bg-white p-2 shadow-[0_30px_80px_-40px_rgba(44,109,255,0.45)] backdrop-blur-lg dark:border-white/10 dark:bg-white/5">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-neutral-200 px-4 py-3 dark:border-white/10">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-md bg-neutral-100 px-3 py-1 text-neutral-700 dark:bg-white/5 dark:text-neutral-300">
                <svg className="h-3 w-3 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-xs">app.adminx.dev/dashboard</span>
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="grid grid-cols-12 gap-4 p-4">
              {/* Sidebar */}
                <div className="col-span-2 space-y-2">
                  <div className="h-8 w-full rounded-md bg-neutral-100 dark:bg-white/10" />
                  <div className="h-6 w-3/4 rounded-md bg-neutral-100 dark:bg-white/10" />
                  <div className="h-6 w-full rounded-md bg-blue-500/20 dark:bg-blue-500/30" />
                  <div className="h-6 w-3/4 rounded-md bg-neutral-100 dark:bg-white/10" />
                  <div className="h-6 w-full rounded-md bg-neutral-100 dark:bg-white/10" />
                </div>

              {/* Main content */}
              <div className="col-span-10 space-y-4">
                {/* Stats row */}
                <div className="grid grid-cols-4 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-white/10 dark:bg-white/5">
                      <div className="h-4 w-16 rounded bg-neutral-200 dark:bg-white/15" />
                      <div className="mt-2 h-8 w-20 rounded bg-neutral-300 dark:bg-white/20" />
                    </div>
                  ))}
                </div>

                {/* Chart area */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 h-48 rounded-lg border border-neutral-200 bg-gradient-to-br from-neutral-100 to-white dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:to-white/5" />
                  <div className="h-48 rounded-lg border border-neutral-200 bg-gradient-to-br from-neutral-100 to-white dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:to-white/5" />
                </div>
              </div>
            </div>
          </div>

          {/* Gradient fade */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent dark:from-neutral-950" />
        </motion.div>
      </div>
    </section>
  );
}
