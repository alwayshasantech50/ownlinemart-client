"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

const BrandIntro = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="site-container py-20 sm:py-28">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="mb-5 text-sm font-semibold text-primary">
          Discover. Create. Own.
        </p>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Your next great idea
          <span className="block text-primary">starts here.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Discover website templates, UI kits, graphics, source code and
          creative resources from independent creators.
        </p>

        <div className="mt-9">
          <a
            href="#asset-types"
            className="btn btn-primary min-h-13 gap-3 px-7 text-base"
          >
            Explore asset types
            <ArrowRight size={19} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default BrandIntro;
