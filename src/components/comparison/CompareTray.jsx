"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { GitCompare, X } from "lucide-react";

import toast from "react-hot-toast";

import {
  useCompareIds,
  clearCompareProducts,
  MAX_COMPARE_ITEMS,
} from "@/lib/product-comparison";

const CompareTray = () => {
  const pathname = usePathname();

  const reduceMotion = useReducedMotion();

  const products = useCompareIds();

  const visiblePage =
    pathname === "/" ||
    pathname === "/explore-products" ||
    pathname?.startsWith("/products/") ||
    pathname?.startsWith("/creators/") ||
    pathname === "/dashboard/buyer/wishlist";

  const handleClear = () => {
    try {
      clearCompareProducts();

      toast.success("Comparison list cleared.");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <AnimatePresence>
      {visiblePage && products.length > 0 && (
        <motion.aside
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 30,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: reduceMotion ? 0 : 30,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
          }}
          className="fixed inset-x-4 bottom-32 z-30 flex flex-wrap items-center gap-3 rounded-2xl border border-violet-200 bg-base-100 p-4 shadow-xl sm:inset-x-auto sm:bottom-32 sm:right-6"
        >
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GitCompare size={23} />
          </span>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold">Compare products</p>

            <p className="text-xs text-base-content/60">
              {products.length}/{MAX_COMPARE_ITEMS} selected
            </p>
          </div>

          <Link href="/compare-products" className="btn btn-primary btn-sm">
            {products.length >= 2 ? "Compare" : "View selection"}
          </Link>

          <button
            type="button"
            aria-label="Clear comparison"
            title="Clear comparison"
            onClick={handleClear}
            className="btn btn-ghost btn-square btn-sm"
          >
            <X size={19} />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default CompareTray;
