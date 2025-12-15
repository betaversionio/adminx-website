"use client";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Connect your database",
    detail: "Point AdminX at Postgres, MySQL, or your Prisma schema. No data leaves your infra.",
  },
  {
    title: "Install extensions",
    detail: "Pick auth, analytics, payments, logging — drop them in like VS Code extensions.",
  },
  {
    title: "Ship the UI",
    detail: "Use ready-made building blocks and theming tokens to ship a polished admin in hours.",
  },
];

export function Workflow() {
  return (
    <section className="relative overflow-hidden bg-neutral-50 py-24 dark:bg-black sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(44,109,255,0.12),transparent_45%),radial-gradient(ellipse_at_center,rgba(110,231,255,0.08),transparent_40%)] dark:bg-[radial-gradient(ellipse_at_top,#2C6DFF22,transparent_45%),radial-gradient(ellipse_at_center,#6EE7FF11,transparent_40%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-neutral-200">
            Shipping workflow
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            From idea to production, without friction
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-neutral-600 dark:text-neutral-400">
            AdminX pairs modern motion with a dark, cinematic shell so your team feels at home immediately.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr,1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-gradient-to-br from-white via-neutral-50 to-transparent p-8 shadow-2xl dark:border-white/10 dark:bg-gradient-to-br dark:from-white/5 dark:via-white/2 dark:to-transparent"
          >
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:38px_38px] dark:bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)]" />
            <div className="relative space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">
                    Live Preview
                  </span>
                </div>
                <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white dark:bg-white/10">
                  Auto-save
                </span>
              </div>
              <div className="rounded-xl border border-neutral-200 bg-white p-4 text-left text-sm text-neutral-800 shadow-inner dark:border-white/10 dark:bg-black/40 dark:text-neutral-200">
                <div className="mb-3 text-xs font-mono text-neutral-500 dark:text-neutral-400">/app/extensions.ts</div>
                <pre className="whitespace-pre-wrap leading-relaxed text-neutral-900 dark:text-neutral-100">
{`import { defineExtension } from "adminx";

export const payments = defineExtension({
  provider: "stripe",
  region: "eu-west-1",
  features: ["billing", "refunds", "webhooks"],
});`}
                </pre>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Runtime", value: "Next.js 16 + Edge" },
                  { label: "Latency", value: "p95 43ms" },
                  { label: "Database", value: "Self-hosted" },
                  { label: "Theme", value: "Acenternity Dark" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-neutral-200 bg-white px-4 py-3 text-left dark:border-white/10 dark:bg-white/5"
                  >
                    <div className="text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                      {item.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-neutral-900 dark:text-white">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-lg backdrop-blur dark:border-white/10 dark:bg-white/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 text-sm font-semibold text-white dark:bg-white/10 dark:text-white">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">{step.title}</h3>
                  <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">{step.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
