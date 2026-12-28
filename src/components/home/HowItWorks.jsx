import Link from "next/link";

import { Search, CreditCard, Download, ArrowUpRight } from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const steps = [
  {
    title: "Discover the right product",
    description:
      "Explore categories, compare digital assets and find resources that match your project requirements.",
    icon: Search,
  },
  {
    title: "Complete your purchase",
    description:
      "Review your order, choose an available payment method and complete your purchase securely.",
    icon: CreditCard,
  },
  {
    title: "Download and create",
    description:
      "Access your purchased files through your dashboard and start bringing your ideas to life.",
    icon: Download,
  },
];

const HowItWorks = ({ dedicated = false }) => {
  return (
    <section className="site-container py-16 sm:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-primary">
          {dedicated ? "For buyers" : "How it works"}
        </p>

        <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
          From inspiration to creation.
        </h2>

        <p className="mt-5 leading-7 text-slate-600">
          Your next digital resource is just three simple steps away.
        </p>
      </Reveal>

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <li key={step.title}>
              <Reveal delay={index * 0.12} className="h-full">
                <article
                  className={`group h-full rounded-3xl border border-base-300 bg-white p-7 text-center transition-shadow hover:shadow-lg ${
                    dedicated
                      ? "transition-colors hover:border-primary/30 hover:bg-violet-50/50"
                      : ""
                  }`}
                >
                  <p className="text-sm font-semibold text-primary">
                    Step {index + 1}
                  </p>

                  <span className="mx-auto mt-6 flex size-16 items-center justify-center rounded-2xl bg-violet-100 text-primary transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
                    <Icon size={30} aria-hidden="true" />
                  </span>

                  <h3 className="mt-6 text-xl font-bold">{step.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>

      {dedicated && (
        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href="/explore-products"
            className="btn btn-primary rounded-xl px-7"
          >
            Explore Products
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      )}
    </section>
  );
};

export default HowItWorks;
