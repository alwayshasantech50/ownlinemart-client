"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import { X } from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { formatFileSize } from "@/lib/product-upload";

const endpoint = "/api/products/seller/products";

export const formatPrice = (paisa) =>
  `৳${(Number(paisa || 0) / 100).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;

export const ProductStatus = ({ status }) => {
  const styles = {
    pending: "bg-amber-100 text-amber-800",
    approved: "bg-emerald-100 text-emerald-800",
    rejected: "bg-red-100 text-red-800",
    archived: "bg-slate-200 text-slate-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        styles[status] || "bg-base-200"
      }`}
    >
      {status}
    </span>
  );
};

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-semibold">{label}</span>

    {children}
  </label>
);

const RejectionReason = ({ product }) => {
  if (product.status !== "rejected" || !product.rejectionReason) {
    return null;
  }

  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <p className="font-bold">Admin rejection reason</p>

      <p className="mt-2 whitespace-pre-wrap break-words">
        {product.rejectionReason}
      </p>
    </div>
  );
};

const ProductDetails = ({ product }) => (
  <div className="space-y-6">
    <div className="grid gap-5 md:grid-cols-[240px_1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.thumbnail}
        alt={product.name}
        className="aspect-video w-full rounded-xl object-cover"
      />

      <div className="min-w-0 space-y-3">
        <ProductStatus status={product.status} />

        <h3 className="break-words text-xl font-bold">{product.name}</h3>

        <p className="text-sm text-slate-500">{product.categoryName}</p>

        <p className="font-bold text-primary">
          {formatPrice(product.effectivePriceInPaisa)}
        </p>

        <p className="text-sm leading-6">{product.shortDescription}</p>

        <p className="text-sm text-slate-500">
          {product.fileType} · {formatFileSize(product.fileSize || 0)}
        </p>
      </div>
    </div>

    <RejectionReason product={product} />

    <div>
      <h4 className="font-semibold">Full description</h4>

      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-7">
        {product.description}
      </p>
    </div>

    <div className="flex flex-wrap gap-2">
      {(product.tags || []).map((tag) => (
        <span key={tag} className="rounded-full bg-base-200 px-3 py-1 text-xs">
          {tag}
        </span>
      ))}
    </div>

    <div>
      <h4 className="mb-3 font-semibold">Preview images</h4>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {(product.previewImages || []).map((image, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${image}-${index}`}
            src={image}
            alt={`${product.name} preview ${index + 1}`}
            className="aspect-video w-full rounded-lg object-cover"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  </div>
);

const SellerProductPanel = ({ selection, onClose, onDone }) => {
  const reduceMotion = useReducedMotion();

  const panelRef = useRef(null);

  const [product, setProduct] = useState(null);

  const [categories, setCategories] = useState([]);

  const [form, setForm] = useState(null);

  const [loading, setLoading] = useState(true);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const [details, categoryData] = await Promise.all([
          apiFetch(`${endpoint}/${selection.id}`),

          selection.mode === "edit"
            ? apiFetch("/api/categories")
            : Promise.resolve({
                categories: [],
              }),
        ]);

        if (!ignore) {
          const item = details.product;

          setProduct(item);

          setCategories(categoryData.categories);

          setForm({
            name: item.name,

            categoryId: item.categoryId,

            shortDescription: item.shortDescription,

            description: item.description,

            price: String(item.priceInPaisa / 100),

            discountPrice:
              item.discountPriceInPaisa == null
                ? ""
                : String(item.discountPriceInPaisa / 100),

            tags: (item.tags || []).join(", "),
          });
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [selection.id, selection.mode, reload]);

  useEffect(() => {
    panelRef.current?.focus({
      preventScroll: true,
    });

    panelRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [reduceMotion]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleUpdate = async (event) => {
    event.preventDefault();

    if (busy) return;

    setBusy(true);

    try {
      const data = await apiFetch(`${endpoint}/${product._id}`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...form,

          tags: form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),

          updatedAt: product.updatedAt,
        }),
      });

      toast.success(data.message);

      onDone();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const handleArchive = async () => {
    if (busy) return;

    setBusy(true);

    try {
      const data = await apiFetch(`${endpoint}/${product._id}/archive`, {
        method: "PATCH",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          updatedAt: product.updatedAt,
        }),
      });

      toast.success(data.message);

      onDone();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const titles = {
    view: "Product details",
    edit: "Edit product",
    archive: "Confirm archive",
  };

  const activeCategory = categories.some(
    (category) => category._id === form?.categoryId,
  );

  return (
    <motion.section
      ref={panelRef}
      tabIndex={-1}
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="scroll-mt-24 rounded-2xl border border-primary/20 bg-base-100 p-5 sm:p-7"
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-bold">{titles[selection.mode]}</h2>

        <button
          type="button"
          aria-label="Close product panel"
          disabled={busy}
          onClick={onClose}
          className="btn btn-ghost btn-circle btn-sm"
        >
          <X size={20} />
        </button>
      </div>

      {loading ? (
        <div className="flex min-h-40 items-center justify-center">
          <span
            role="status"
            aria-label="Loading product"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="space-y-3">
          <p role="alert" className="text-error">
            {error}
          </p>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setError("");
              setLoading(true);
              setReload((previous) => previous + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : selection.mode === "view" ? (
        <ProductDetails product={product} />
      ) : selection.mode === "edit" ? (
        product.status === "archived" ? (
          <p>Archived products cannot be edited.</p>
        ) : (
          <form onSubmit={handleUpdate} className="space-y-5">
            <RejectionReason product={product} />

            <div className="rounded-xl bg-violet-50 p-4 text-sm leading-6 text-violet-900">
              Updating product information will submit your product for Admin
              approval again. Existing images and the digital file will remain
              unchanged.
            </div>

            <fieldset disabled={busy} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Product name">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    minLength={4}
                    maxLength={100}
                    required
                    className="input w-full"
                  />
                </Field>

                <Field label="Category">
                  <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    required
                    className="select w-full"
                  >
                    <option value="">Select category</option>

                    {!activeCategory && form.categoryId && (
                      <option value={form.categoryId} disabled>
                        Previous category (unavailable)
                      </option>
                    )}

                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <Field label="Short description">
                <textarea
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={handleChange}
                  minLength={20}
                  maxLength={200}
                  rows={3}
                  required
                  className="textarea w-full"
                />
              </Field>

              <Field label="Full description">
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  minLength={50}
                  maxLength={5000}
                  rows={5}
                  required
                  className="textarea w-full"
                />
              </Field>

              <Field label="Tags (comma separated)">
                <input
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  maxLength={369}
                  required
                  className="input w-full"
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Regular price (BDT)">
                  <input
                    type="number"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    min="0.01"
                    max="100000"
                    step="0.01"
                    required
                    className="input w-full"
                  />
                </Field>

                <Field label="Discount price (optional)">
                  <input
                    type="number"
                    name="discountPrice"
                    value={form.discountPrice}
                    onChange={handleChange}
                    min="0.01"
                    max="100000"
                    step="0.01"
                    className="input w-full"
                  />
                </Field>
              </div>
            </fieldset>

            <div className="flex flex-wrap justify-end gap-3">
              <button
                type="button"
                disabled={busy}
                onClick={onClose}
                className="btn btn-outline"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={busy || !activeCategory}
                className="btn btn-primary"
              >
                {busy ? "Saving..." : "Save and submit for approval"}
              </button>
            </div>
          </form>
        )
      ) : (
        <div className="space-y-5">
          <p className="text-sm leading-7">
            Are you sure you want to archive <strong>{product.name}</strong>?
            The product will no longer be available for new purchases once
            public listings and checkout are connected.
          </p>

          <p className="text-sm text-slate-500">
            Existing product records and files will be preserved.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              className="btn btn-outline"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={busy || product.status === "archived"}
              onClick={handleArchive}
              className="btn btn-error"
            >
              {busy ? "Archiving..." : "Archive product"}
            </button>
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default SellerProductPanel;
