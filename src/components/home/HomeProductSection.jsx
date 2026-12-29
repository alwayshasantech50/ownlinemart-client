"use client";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Package } from "lucide-react";

import PublicProductCard from "@/components/products/PublicProductCard";

const HomeProductSection = ({
  title,
  description,
  products = [],
  href = "/explore-products",
  emptyMessage = "No products are currently available.",
  alternate = false,
  featuredLayout = false,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className={alternate ? "bg-base-200/50" : ""}>
      <div className="site-container py-14 sm:py-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              {title}
            </h2>

            <p className="mt-3 leading-7 text-base-content/60">{description}</p>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-2 self-start text-sm font-semibold text-primary"
          >
            View all
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="mt-9 rounded-2xl border border-dashed border-base-300 bg-base-100 py-12 text-center">
            <Package size={36} className="mx-auto text-base-content/30" />

            <p className="mt-4 text-sm text-base-content/60">{emptyMessage}</p>
          </div>
        ) : (
          <div
            className={
              featuredLayout
                ? "mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                : "mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            }
          >
            {products.map((product, index) => (
              <motion.div
                key={product._id}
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
                className="min-w-0"
              >
                <PublicProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default HomeProductSection;
