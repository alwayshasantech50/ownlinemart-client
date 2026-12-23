"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ProductSearch from "@/components/shared/ProductSearch";

const BrandIntro = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden border-b border-violet-100 bg-linear-to-br from-white via-[#faf8ff] to-[#ede9fe]">
      <div className="site-container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-14 lg:py-24">
        {/* Hero text */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#111827] sm:text-5xl lg:text-6xl xl:text-7xl">
            Your next great
            <span className="block text-primary">idea starts here.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Discover beautiful website templates, UI kits, graphics, and digital
            resources from independent creators. Find the perfect assets for
            your next project.
          </p>

          <div className="mt-8">
            <ProductSearch />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/explore-products"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              Browse all products
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>

            <Link
              href="/become-a-seller"
              className="text-sm font-semibold text-slate-600 hover:text-primary"
            >
              Start selling
            </Link>
          </div>
        </motion.div>

        {/* Digital asset preview */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  scale: 0.96,
                  y: 20,
                }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.7,
            delay: reduceMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <div className="relative aspect-4/3 overflow-hidden rounded-[2rem] border-4 border-white/80 bg-violet-100 shadow-2xl shadow-violet-900/15">
            <Image
              src="/images/marketplace-hero.png"
              alt="Creative previews of website templates, UI kits, typography designs and e-books"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              loading="eager"
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandIntro;
