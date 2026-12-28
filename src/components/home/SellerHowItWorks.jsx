import Link from "next/link";

import { UserPlus, UploadCloud, BarChart3, ArrowUpRight } from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const sellerSteps = [
  {
    title: "Become a seller",
    description:
      "Submit a seller application and get approved to start your creator journey on OwnlineMart.",
    icon: UserPlus,
    color: "bg-violet-100 text-violet-700",
    hover: "hover:bg-violet-50 hover:border-violet-200",
  },
  {
    title: "Upload your digital products",
    description:
      "Add your digital files, product information, previews and pricing. Submit your listing for marketplace approval.",
    icon: UploadCloud,
    color: "bg-blue-100 text-blue-700",
    hover: "hover:bg-blue-50 hover:border-blue-200",
  },
  {
    title: "Sell and grow",
    description:
      "Reach new customers, monitor your sales, track earnings and manage customer feedback from your seller dashboard.",
    icon: BarChart3,
    color: "bg-emerald-100 text-emerald-700",
    hover: "hover:bg-emerald-50 hover:border-emerald-200",
  },
];

const SellerHowItWorks = () => {
  return (
    <section className="border-y border-base-300 bg-base-200/50">
      <div className="site-container py-16 sm:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold text-primary">For sellers</p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Turn your creativity into opportunity.
          </h2>

          <p className="mt-5 leading-7 text-slate-600">
            Share your digital creations with customers and grow your creative
            business in three simple steps.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {sellerSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <li key={step.title}>
                <Reveal delay={index * 0.12} className="h-full">
                  <article
                    className={`group h-full rounded-3xl border border-base-300 bg-white p-7 text-center transition-all duration-300 hover:shadow-lg ${step.hover}`}
                  >
                    <p className="text-sm font-semibold text-primary">
                      Step {index + 1}
                    </p>

                    <span
                      className={`mx-auto mt-6 flex size-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${step.color}`}
                    >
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

        <Reveal delay={0.15} className="mt-10 text-center">
          <Link
            href="/become-a-seller"
            className="btn btn-primary rounded-xl px-7"
          >
            Become a Seller
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
};

export default SellerHowItWorks;
