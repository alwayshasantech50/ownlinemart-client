"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Layers } from "lucide-react";

const AuthPanel = ({
  eyebrow = "Join OwnlineMart",
  title,
  description,
  children,
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-base-200 px-5 py-12 sm:py-16 lg:py-20">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-sm lg:grid-cols-2"
      >
        <div className="relative hidden min-h-full flex-col justify-between overflow-hidden bg-[#21143f] p-10 text-white lg:flex">
          <div className="relative z-10 flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-violet-600">
              <Layers size={22} />
            </span>

            <span className="text-xl font-extrabold">OwnlineMart.</span>
          </div>

          <div className="relative my-10 aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/marketplace-hero.png"
              alt="Collection of creative digital products"
              fill
              sizes="500px"
              className="object-cover"
            />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold leading-tight">
              Make your next idea happen.
            </h2>

            <p className="mt-4 text-sm leading-7 text-violet-200">
              Discover exceptional digital resources from independent creators
              and bring your creative projects to life.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-10 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-widest text-primary">
            {eyebrow}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
            {title}
          </h1>

          <p className="mt-3 text-sm leading-7 text-base-content/65">
            {description}
          </p>

          <div className="mt-8">{children}</div>
        </div>
      </motion.div>
    </section>
  );
};

export default AuthPanel;
