"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  LayoutTemplate,
  Layers,
  Code,
  Palette,
  BookOpen,
  Presentation,
  ArrowUpRight,
  Package,
} from "lucide-react";

import { productCategories } from "@/lib/productCategories";

const categoryStyles = {
  "website-templates": {
    icon: LayoutTemplate,
    color: "bg-violet-100 text-violet-700",
  },

  "ui-kits": {
    icon: Layers,
    color: "bg-blue-100 text-blue-700",
  },

  "source-code": {
    icon: Code,
    color: "bg-emerald-100 text-emerald-700",
  },

  "graphics-illustrations": {
    icon: Palette,
    color: "bg-pink-100 text-pink-700",
  },

  ebooks: {
    icon: BookOpen,
    color: "bg-amber-100 text-amber-700",
  },

  "presentation-templates": {
    icon: Presentation,
    color: "bg-cyan-100 text-cyan-700",
  },
};

const Categories = ({ categories = [] }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="site-container py-16 sm:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Explore by category.
          </h2>

          <p className="mt-3 leading-7 text-slate-600">
            Find the right resources for whatever you are creating.
          </p>
        </div>

        <Link
          href="/explore-products"
          className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary"
        >
          Explore all
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="mt-9 rounded-2xl border border-dashed border-base-300 p-10 text-center">
          <p className="text-sm text-base-content/60">
            No categories are currently available.
          </p>
        </div>
      ) : (
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const style = categoryStyles[category.slug] || {
              icon: Package,
              color: "bg-violet-100 text-violet-700",
            };

            const Icon = style.icon;

            const description =
              category.description ||
              productCategories.find((item) => item.slug === category.slug)
                ?.description ||
              "";

            return (
              <motion.div
                key={category._id || category.slug}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 20,
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.35,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <Link
                  href={`/explore-products?category=${encodeURIComponent(
                    category.slug,
                  )}`}
                  className="group flex h-full flex-col rounded-2xl border border-base-300 bg-white p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg active:bg-primary/5"
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex size-14 items-center justify-center rounded-2xl ${style.color}`}
                    >
                      <Icon size={26} aria-hidden="true" />
                    </span>

                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className="text-slate-400 transition-colors group-hover:text-primary"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">{category.name}</h3>

                  {description && (
                    <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
                      {description}
                    </p>
                  )}

                  <div className="mt-5">
                    <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {category.productCount}{" "}
                      {category.productCount === 1 ? "product" : "products"}
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Categories;
