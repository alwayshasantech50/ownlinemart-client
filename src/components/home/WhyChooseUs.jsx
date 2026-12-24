import { ShieldCheck, Download, Store, FileText } from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const features = [
  {
    title: "Secure purchases",
    description:
      "Shop confidently with a secure checkout and backend-verified payment process.",
    icon: ShieldCheck,
  },
  {
    title: "Instant downloads",
    description:
      "Access your purchased digital products directly from your personal download library.",
    icon: Download,
  },
  {
    title: "Creator-friendly tools",
    description:
      "Publish products, monitor sales, manage listings and track your estimated earnings.",
    icon: Store,
  },
  {
    title: "Transparent information",
    description:
      "Know exactly what you are buying with detailed descriptions, previews, pricing and reviews.",
    icon: FileText,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#111827] text-white">
      <div className="site-container grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="text-sm font-semibold text-violet-300">
            Why choose OwnlineMart?
          </p>

          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Built for buyers.
            <span className="block text-violet-300">
              Designed for creators.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-slate-300">
            Everything you need to discover, purchase and sell digital
            resources, brought together in one marketplace.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal
                key={feature.title}
                delay={index * 0.08}
                className="h-full"
              >
                <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <Icon size={25} aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
