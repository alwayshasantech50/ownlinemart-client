"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Package, ShoppingBag } from "lucide-react";

const FeaturedCreators = ({ creators = [] }) => {
  const reduceMotion = useReducedMotion();

  if (creators.length === 0) {
    return null;
  }

  return (
    <section className="site-container py-14 sm:py-16">
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Meet our creators.
      </h2>

      <p className="mt-3 leading-7 text-base-content/60">
        Discover independent creators and their published digital products.
      </p>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {creators.map((creator, index) => {
          const name = creator.name || "Creator";

          const initials = name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part.charAt(0))
            .join("")
            .toUpperCase();

          return (
            <motion.div
              key={creator.id}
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
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
            >
              <Link
                href={`/creators/${encodeURIComponent(creator.id)}`}
                className="group block h-full rounded-2xl border border-base-300 bg-base-100 p-6 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-lg active:bg-primary/5"
              >
                <div className="relative mx-auto flex size-20 items-center justify-center overflow-hidden rounded-full bg-violet-100 text-xl font-extrabold text-violet-700">
                  {initials}

                  {creator.image && (
                    <img
                      src={creator.image}
                      alt=""
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </div>

                <h3 className="mt-4 text-lg font-extrabold">{name}</h3>

                <div className="mt-5 grid grid-cols-2 divide-x divide-base-300 rounded-xl bg-base-200 py-4">
                  <div>
                    <Package size={18} className="mx-auto text-primary" />

                    <p className="mt-2 font-bold">{creator.totalProducts}</p>

                    <p className="text-xs text-base-content/60">Products</p>
                  </div>

                  <div>
                    <ShoppingBag size={18} className="mx-auto text-primary" />

                    <p className="mt-2 font-bold">{creator.totalSales}</p>

                    <p className="text-xs text-base-content/60">Sales</p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-primary">
                  View creator
                  <ArrowUpRight
                    size={17}
                    className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FeaturedCreators;
