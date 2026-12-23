import {
  LayoutTemplate,
  Palette,
  Code,
  BookOpen,
} from "lucide-react";

import Logo from "@/components/shared/Logo";
import BrandIntro from "@/components/home/BrandIntro";

const categories = [
  {
    name: "Website Templates",
    description: "Ready-to-use website designs.",
    icon: LayoutTemplate,
    color: "bg-violet-100 text-violet-700",
  },
  {
    name: "Graphics & UI Kits",
    description: "Creative resources for designers.",
    icon: Palette,
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Source Code",
    description: "Code packages for developers.",
    icon: Code,
    color: "bg-sky-100 text-sky-700",
  },
  {
    name: "E-books",
    description: "Knowledge and digital guides.",
    icon: BookOpen,
    color: "bg-emerald-100 text-emerald-700",
  },
];

const HomePage = () => {
  return (
    <main className="min-h-screen">
      <header className="border-b border-base-300 bg-base-100">
        <div className="site-container flex min-h-20 items-center">
          <Logo />
        </div>
      </header>

      <BrandIntro />

      <section
        id="asset-types"
        className="site-container scroll-mt-10 pb-20"
      >
        <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
          Digital asset categories
        </h2>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.name}
                className="rounded-2xl border border-base-300 bg-base-100 p-6 transition-shadow hover:shadow-md"
              >
                <span
                  className={`flex size-12 items-center justify-center rounded-xl ${category.color}`}
                >
                  <Icon
                    size={24}
                    aria-hidden="true"
                  />
                </span>

                <h3 className="mt-5 text-lg font-bold">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {category.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default HomePage;