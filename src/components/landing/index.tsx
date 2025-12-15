import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Logos } from "./logos";
import { Features } from "./features";
import { Extensions } from "./extensions";
import { Workflow } from "./workflow";
import { Testimonials } from "./testimonials";
import { CTA } from "./cta";
import { Footer } from "./footer";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <Extensions />
        <Workflow />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
