"use client";

import { GitCompare } from "lucide-react";

import toast from "react-hot-toast";

import { useCompareIds, toggleCompareProduct } from "@/lib/product-comparison";

const CompareButton = ({ productId, compact = false }) => {
  const products = useCompareIds();

  const selected = products.includes(productId);

  const handleCompare = () => {
    try {
      const added = toggleCompareProduct(productId);

      toast.success(
        added
          ? "Product added to comparison."
          : "Product removed from comparison.",
      );
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCompare}
      aria-pressed={selected}
      aria-label={selected ? "Remove from comparison" : "Add to comparison"}
      title={selected ? "Remove from comparison" : "Compare product"}
      className={`btn btn-sm transition-all duration-200 active:scale-95 motion-reduce:transform-none ${
        compact ? "btn-circle shadow-sm" : "rounded-xl"
      } ${
        selected
          ? "border-violet-200 bg-violet-100 text-primary hover:bg-violet-200"
          : "border-base-300 bg-base-100 text-slate-600 hover:border-primary hover:text-primary"
      }`}
    >
      <GitCompare size={18} />

      {!compact && (selected ? "Added to Compare" : "Compare")}
    </button>
  );
};

export default CompareButton;
