"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  PackageSearch,
  AlertCircle,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import { isLoginRequired } from "@/lib/buyer-cart";

import PublicProductCard from "./PublicProductCard";

const projectOptions = [
  {
    value: "website",
    label: "Website or portfolio",
  },
  {
    value: "ui",
    label: "UI/UX design",
  },
  {
    value: "code",
    label: "Software development",
  },
  {
    value: "graphics",
    label: "Graphics and illustrations",
  },
  {
    value: "learning",
    label: "Learning resources",
  },
  {
    value: "presentation",
    label: "Professional presentation",
  },
];

const budgetOptions = [
  { value: "500", label: "Up to ৳500" },
  { value: "1000", label: "Up to ৳1,000" },
  { value: "2000", label: "Up to ৳2,000" },
  { value: "any", label: "Any price" },
];

const priorityOptions = [
  {
    value: "relevance",
    label: "Best match for my project",
  },
  {
    value: "rating",
    label: "Highest customer ratings",
  },
  {
    value: "price",
    label: "Affordable pricing",
  },
];

const PreferenceField = ({ label, value, options, onChange }) => {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="text-sm font-semibold">{label}</span>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="select w-full bg-base-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
};

const AIProductFinder = ({ returnTo = "/explore-products" }) => {
  const reduceMotion = useReducedMotion();

  const requestRef = useRef(null);

  const [expanded, setExpanded] = useState(false);

  const [projectType, setProjectType] = useState("website");

  const [budget, setBudget] = useState("1000");

  const [priority, setPriority] = useState("relevance");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  const [error, setError] = useState("");

  const [loginRequired, setLoginRequired] = useState(false);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  const updatePreference = (setter, value) => {
    setter(value);

    setResult(null);

    setError("");

    setLoginRequired(false);
  };

  const handleRecommendations = async (event) => {
    event.preventDefault();

    if (requestRef.current) return;

    const controller = new AbortController();

    requestRef.current = controller;

    setLoading(true);

    setError("");

    setResult(null);

    setLoginRequired(false);

    try {
      const data = await apiFetch("/api/products/buyer/recommendations", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          projectType,

          maxBudget: budget === "any" ? null : Number(budget),

          priority,
        }),

        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      if (
        !Array.isArray(data?.products) ||
        !["ai", "standard", "empty"].includes(data.source)
      ) {
        throw new Error("Invalid recommendation response.");
      }

      setResult(data);
    } catch (error) {
      if (controller.signal.aborted) return;

      if (error.status === 401 || isLoginRequired(error)) {
        setLoginRequired(true);

        setError("Please sign in as a buyer to get product recommendations.");

        return;
      }

      if (error.status === 403) {
        setError(
          "Product recommendations are currently available to buyer accounts.",
        );

        return;
      }

      setError(error.message || "Unable to load recommendations.");
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null;
      }

      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  };

  return (
    <section className="mb-7 overflow-hidden rounded-2xl border border-violet-200 bg-violet-50/70">
      {/* Finder heading */}

      <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <Sparkles size={25} aria-hidden="true" />
          </div>

          <div>
            <h2 className="text-lg font-extrabold sm:text-xl">
              AI Product Finder
            </h2>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Discover products suited to your project.
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="ai-product-finder-panel"
          onClick={() => setExpanded((previous) => !previous)}
          className="btn btn-primary btn-sm"
        >
          {expanded ? "Close finder" : "Try AI Finder"}

          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            id="ai-product-finder-panel"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: reduceMotion ? 1 : 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
            }}
            className="border-t border-violet-200 p-5 sm:p-6"
          >
            {/* Recommendation preferences */}

            <form onSubmit={handleRecommendations}>
              <fieldset disabled={loading}>
                <div className="grid gap-4 md:grid-cols-3">
                  <PreferenceField
                    label="What are you creating?"
                    value={projectType}
                    options={projectOptions}
                    onChange={(value) =>
                      updatePreference(setProjectType, value)
                    }
                  />

                  <PreferenceField
                    label="Maximum budget"
                    value={budget}
                    options={budgetOptions}
                    onChange={(value) => updatePreference(setBudget, value)}
                  />

                  <PreferenceField
                    label="What matters most?"
                    value={priority}
                    options={priorityOptions}
                    onChange={(value) => updatePreference(setPriority, value)}
                  />
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-6 text-slate-500">
                    Uses Google Gemini to rank available marketplace products.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary shrink-0"
                  >
                    {loading ? (
                      <>
                        <span className="loading loading-spinner loading-sm" />
                        Finding products...
                      </>
                    ) : (
                      <>
                        <Sparkles size={18} />
                        Find My Products
                      </>
                    )}
                  </button>
                </div>
              </fieldset>
            </form>

            {/* Loading feedback */}

            {loading && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-violet-200 bg-white p-5 text-center"
              >
                <span className="loading loading-dots loading-lg text-primary" />

                <p className="mt-2 text-sm font-medium">
                  Finding the best matches for you...
                </p>
              </div>
            )}

            {/* Error feedback */}

            {error && (
              <div
                role="alert"
                className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle size={20} className="shrink-0 text-red-600" />

                  <p className="text-sm text-red-700">{error}</p>
                </div>

                {loginRequired && (
                  <Link
                    href={`/login?next=${encodeURIComponent(returnTo)}`}
                    className="btn btn-primary btn-sm mt-4"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            )}

            {/* Recommendation results */}

            {result && (
              <div className="mt-8 border-t border-violet-200 pt-6">
                {result.products.length === 0 ? (
                  <div className="rounded-2xl border border-base-300 bg-white px-5 py-10 text-center">
                    <PackageSearch size={40} className="mx-auto text-primary" />

                    <h3 className="mt-4 text-lg font-bold">
                      No matching products
                    </h3>

                    <p className="mt-2 text-sm text-slate-600">
                      {result.message}
                    </p>
                  </div>
                ) : (
                  <>
                    <div aria-live="polite" className="mb-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-extrabold">
                          Recommended for you
                        </h3>

                        {result.source === "ai" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                            <Sparkles size={13} />
                            AI recommended
                          </span>
                        ) : (
                          <span className="rounded-full bg-base-200 px-3 py-1 text-xs font-medium">
                            Standard recommendations
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm text-slate-600">
                        {result.message}
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {result.products.map((product, index) => (
                        <motion.div
                          key={product._id}
                          initial={
                            reduceMotion
                              ? false
                              : {
                                  opacity: 0,
                                  y: 16,
                                }
                          }
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,

                            delay: reduceMotion ? 0 : index * 0.06,
                          }}
                          className="h-full"
                        >
                          <PublicProductCard product={product} />
                        </motion.div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AIProductFinder;
