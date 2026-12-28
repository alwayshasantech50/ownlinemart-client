"use client";

import { motion, useReducedMotion } from "motion/react";

import { Package, Users, Layers, ShoppingBag } from "lucide-react";

const MarketplaceStats = ({ summary }) => {
  const reduceMotion = useReducedMotion();

  const statistics = [
    {
      title: "Available products",
      value: summary.totalProducts,
      icon: Package,
    },
    {
      title: "Creators with listings",
      value: summary.totalCreators,
      icon: Users,
    },
    {
      title: "Active categories",
      value: summary.totalCategories,
      icon: Layers,
    },
    {
      title: "Sales of listed products",
      value: summary.totalSales,
      icon: ShoppingBag,
    },
  ];

  return (
    <section className="border-y border-base-300 bg-base-100">
      <div className="site-container grid grid-cols-2 gap-5 py-8 lg:grid-cols-4">
        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 12,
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
              className="flex flex-col items-center rounded-xl p-4 text-center transition-colors duration-300 hover:bg-primary/5 active:bg-primary/10"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon size={23} />
              </div>

              <p className="mt-3 text-2xl font-extrabold text-primary sm:text-3xl">
                {Number(item.value || 0).toLocaleString("en-BD")}
              </p>

              <p className="mt-2 text-sm font-medium text-base-content/70">
                {item.title}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default MarketplaceStats;
