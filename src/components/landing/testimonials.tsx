"use client";
import { motion } from "framer-motion";
import { InfiniteMovingCards } from "@/components/aceternity";

const testimonials = [
  {
    quote:
      "AdminX has completely transformed how we build internal tools. What used to take weeks now takes days. The extension system is brilliant.",
    name: "Sarah Chen",
    title: "CTO at TechFlow",
  },
  {
    quote:
      "The VS Code-like architecture makes it incredibly intuitive. Our team was productive from day one. Best admin panel solution we've used.",
    name: "Michael Torres",
    title: "Engineering Lead at DataScale",
  },
  {
    quote:
      "Finally, an admin panel that doesn't lock us into a vendor. The ability to swap extensions without code changes is a game-changer.",
    name: "Emily Watson",
    title: "Head of Product at CloudSync",
  },
  {
    quote:
      "We migrated from a custom solution to AdminX and saved countless engineering hours. The TypeScript support is exceptional.",
    name: "David Park",
    title: "Senior Developer at StartupLab",
  },
  {
    quote:
      "AdminX's self-hosted approach means we have complete control over our data. That was non-negotiable for our enterprise clients.",
    name: "Lisa Johnson",
    title: "VP Engineering at SecureNet",
  },
  {
    quote:
      "The extension marketplace is exactly what we needed. We found plugins for everything - auth, analytics, payments. Saved months of work.",
    name: "James Wilson",
    title: "Founder at DevTools Inc",
  },
];

const testimonials2 = [
  {
    quote:
      "I've tried every admin panel builder out there. AdminX is the only one that feels like it was built by developers, for developers.",
    name: "Anna Martinez",
    title: "Full Stack Developer",
  },
  {
    quote:
      "The performance is incredible. Our admin panel handles millions of records without breaking a sweat. Vite + React is the perfect combo.",
    name: "Robert Kim",
    title: "Tech Lead at ScaleUp",
  },
  {
    quote:
      "Documentation is top-notch. I had our first extension built and deployed in under an hour. That's unheard of.",
    name: "Sophie Brown",
    title: "Developer Advocate at API Corp",
  },
  {
    quote:
      "We replaced three different tools with AdminX. One platform for user management, analytics, and content moderation. Brilliant.",
    name: "Chris Anderson",
    title: "Operations Director at MediaHub",
  },
  {
    quote:
      "The community around AdminX is amazing. Every question I've had was answered within hours. True open source spirit.",
    name: "Maria Garcia",
    title: "Software Engineer at OpenStack",
  },
  {
    quote:
      "Switching from Retool to AdminX was the best decision we made. Self-hosted, no per-seat pricing, and way more flexible.",
    name: "Tom Baker",
    title: "CTO at FinanceApp",
  },
];

export function Testimonials() {
  return (
    <section className="bg-neutral-50 dark:bg-neutral-950 py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-base font-semibold leading-7 text-[rgb(44,109,255)]">
            Testimonials
          </h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            Loved by developers worldwide
          </p>
          <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">
            See what our community is saying about AdminX
          </p>
        </motion.div>
      </div>

      {/* Infinite Moving Cards - Row 1 */}
      <div className="mb-8">
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="slow"
          pauseOnHover={true}
        />
      </div>

      {/* Infinite Moving Cards - Row 2 (opposite direction) */}
      <div>
        <InfiniteMovingCards
          items={testimonials2}
          direction="right"
          speed="slow"
          pauseOnHover={true}
        />
      </div>
    </section>
  );
}
