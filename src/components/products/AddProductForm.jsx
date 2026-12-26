"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  CheckCircle,
  FileText,
  Image as ImageIcon,
  LockKeyhole,
  PackagePlus,
  ShieldCheck,
  Wallet,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { getFileDescriptor, uploadProductFile } from "@/lib/product-upload";

import ProductFileUpload from "./ProductFileUpload";

const initialForm = {
  name: "",
  categoryId: "",
  shortDescription: "",
  description: "",
  price: "",
  discountPrice: "",
  tags: "",
};

const FormSection = ({ icon: Icon, title, children }) => (
  <section className="rounded-2xl border border-base-300 bg-base-100 p-5 sm:p-7">
    <div className="mb-6 flex items-center gap-3">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-primary">
        <Icon size={22} />
      </div>

      <h2 className="text-lg font-bold">{title}</h2>
    </div>

    {children}
  </section>
);

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-semibold">{label}</span>

    {children}
  </label>
);

const jsonOptions = (method, body) => ({
  method,
  headers: {
    "Content-Type": "application/json",
  },
  ...(body === undefined ? {} : { body: JSON.stringify(body) }),
});

const AddProductForm = () => {
  const reduceMotion = useReducedMotion();

  const formRef = useRef(null);

  const completedFiles = useRef(new Set());

  const [form, setForm] = useState(initialForm);

  const [categories, setCategories] = useState([]);

  const [thumbnail, setThumbnail] = useState([]);

  const [previews, setPreviews] = useState([]);

  const [digitalFile, setDigitalFile] = useState([]);

  const [draft, setDraft] = useState(null);

  const [submission, setSubmission] = useState(null);

  const [success, setSuccess] = useState(null);

  const [loading, setLoading] = useState(true);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const [progress, setProgress] = useState(0);

  const [message, setMessage] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const load = async () => {
      try {
        const [categoryData, draftData] = await Promise.all([
          apiFetch("/api/categories"),
          apiFetch("/api/products/seller/uploads"),
        ]);

        if (!ignore) {
          setCategories(categoryData.categories);

          setDraft(draftData.draft);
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
  }, [reload]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setThumbnail([]);
    setPreviews([]);
    setDigitalFile([]);
    setSubmission(null);
    setDraft(null);
    setSuccess(null);
    setProgress(0);
    setMessage("");

    completedFiles.current.clear();
  };

  const handleDiscard = async () => {
    if (!draft || busy) return;

    setBusy(true);

    try {
      const data = await apiFetch(
        `/api/products/seller/uploads/${draft.productId}`,
        {
          method: "DELETE",
        },
      );

      setDraft(null);
      setSubmission(null);
      setProgress(0);
      setMessage("");

      completedFiles.current.clear();

      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (busy) return;

    if (draft && !submission) {
      toast.error("Discard the previous unfinished upload first.");
      return;
    }

    if (
      thumbnail.length !== 1 ||
      previews.length === 0 ||
      digitalFile.length !== 1
    ) {
      toast.error(
        "Please select a thumbnail, preview images and digital file.",
      );
      return;
    }

    let upload = submission;

    setBusy(true);

    try {
      const selectedFiles = [
        {
          slot: "thumbnail",
          file: thumbnail[0],
        },

        ...previews.map((file, index) => ({
          slot: `preview-${index}`,
          file,
        })),

        {
          slot: "digital",
          file: digitalFile[0],
        },
      ];

      if (!upload) {
        setMessage("Preparing secure uploads...");

        const data = await apiFetch(
          "/api/products/seller/uploads",
          jsonOptions("POST", {
            ...form,

            tags: form.tags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean),

            thumbnail: getFileDescriptor(thumbnail[0]),

            previews: previews.map(getFileDescriptor),

            digitalFile: getFileDescriptor(digitalFile[0]),
          }),
        );

        upload = data.upload;

        setSubmission(upload);

        setDraft({
          productId: upload.productId,
          name: form.name,
          expiresAt: upload.expiresAt,
        });
      }

      const totalBytes = selectedFiles.reduce(
        (total, item) => total + item.file.size,
        0,
      );

      let completedBytes = selectedFiles
        .filter((item) => completedFiles.current.has(item.slot))
        .reduce((total, item) => total + item.file.size, 0);

      for (const item of selectedFiles) {
        if (completedFiles.current.has(item.slot)) {
          continue;
        }

        const ticket = upload.tickets.find((value) => value.slot === item.slot);

        if (!ticket) {
          throw new Error("Upload authorization is missing.");
        }

        setMessage(`Uploading ${item.file.name}...`);

        await uploadProductFile({
          file: item.file,

          ticket,

          endpoint: upload.endpoint,

          onProgress: (uploadedBytes) => {
            const percentage = Math.round(
              ((completedBytes + uploadedBytes) / totalBytes) * 100,
            );

            setProgress(Math.min(100, percentage));
          },
        });

        completedFiles.current.add(item.slot);

        completedBytes += item.file.size;

        setProgress(Math.round((completedBytes / totalBytes) * 100));
      }

      setMessage("Verifying files and submitting product...");

      const data = await apiFetch(
        `/api/products/seller/uploads/${upload.productId}/submit`,
        {
          method: "POST",
        },
      );

      setSuccess(data.product);

      setDraft(null);
      setSubmission(null);
      setMessage("");

      completedFiles.current.clear();

      toast.success(data.message);
    } catch (error) {
      toast.error(error.message);

      setMessage("Submission interrupted. Retry or discard the upload.");

      // Recover draft information if the server
      // created it but the response was interrupted.
      if (!upload) {
        try {
          const data = await apiFetch("/api/products/seller/uploads");

          setDraft(data.draft);
        } catch {
          // Retain the previous error message.
        }
      }
    } finally {
      setBusy(false);
    }
  };

  const discount = Number(form.discountPrice);

  const regular = Number(form.price);

  const hasDiscount =
    form.discountPrice !== "" &&
    regular > 0 &&
    discount > 0 &&
    discount < regular;

  const discountPercentage = hasDiscount
    ? Math.round(((regular - discount) / regular) * 100)
    : 0;

  const formLocked = busy || Boolean(draft) || Boolean(submission);

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span
          role="status"
          aria-label="Loading product form"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 p-7">
        <p role="alert" className="text-error">
          {error}
        </p>

        <button
          type="button"
          className="btn btn-primary mt-5"
          onClick={() => {
            setError("");
            setLoading(true);
            setReload((previous) => previous + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (success) {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-xl rounded-3xl border border-base-300 bg-base-100 p-8 text-center sm:p-12"
      >
        <CheckCircle size={56} className="mx-auto text-emerald-600" />

        <h1 className="mt-5 text-2xl font-extrabold">Product submitted!</h1>

        <p className="mt-3 text-sm leading-7 text-slate-500">
          Your product has been submitted for administrative review. Once
          approved, it can appear in the marketplace.
        </p>

        <span className="mt-5 inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-800">
          {success.status}
        </span>

        <div>
          <button
            type="button"
            onClick={resetForm}
            className="btn btn-primary mt-8"
          >
            <PackagePlus size={18} />
            Add another product
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-7"
    >
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Add a new product</h1>

        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
          Publish your creative digital resources to the OwnlineMart
          marketplace.
        </p>
      </header>

      {draft && (
        <div className="flex flex-col gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-amber-900">Upload in progress</p>

            <p className="mt-1 text-sm text-amber-800">{draft.name}</p>

            {!submission && (
              <p className="mt-2 text-xs text-amber-800">
                Discard this unfinished upload to start a new submission.
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={handleDiscard}
            className="btn btn-sm btn-outline"
          >
            Discard upload
          </button>
        </div>
      )}

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
      >
        <fieldset disabled={formLocked} className="min-w-0 space-y-6">
          <FormSection icon={FileText} title="Product information">
            <div className="space-y-5">
              <Field label="Product name">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  minLength={4}
                  maxLength={100}
                  placeholder="Modern portfolio template"
                  required
                  className="input w-full"
                />
              </Field>

              <Field label="Category">
                <select
                  name="categoryId"
                  value={form.categoryId}
                  onChange={handleChange}
                  className="select w-full"
                  required
                >
                  <option value="">Select a category</option>

                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Short description">
                <textarea
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={handleChange}
                  minLength={20}
                  maxLength={200}
                  required
                  rows={3}
                  placeholder="Introduce your product in a few sentences."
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
                  required
                  rows={6}
                  placeholder="Explain features, compatibility, included files and how customers can use the product."
                  className="textarea w-full"
                />
              </Field>

              <Field label="Tags (comma separated)">
                <input
                  name="tags"
                  value={form.tags}
                  onChange={handleChange}
                  maxLength={350}
                  required
                  placeholder="nextjs, portfolio, responsive"
                  className="input w-full"
                />
              </Field>
            </div>
          </FormSection>

          <FormSection icon={ImageIcon} title="Product visuals">
            <div className="space-y-7">
              <ProductFileUpload
                title="Thumbnail image"
                description="Choose one clear cover image for your product."
                files={thumbnail}
                onChange={setThumbnail}
                disabled={formLocked}
              />

              <div className="border-t border-base-300 pt-6">
                <ProductFileUpload
                  title="Preview images"
                  description="Show customers what they will receive. Add 1 to 4 images."
                  files={previews}
                  onChange={setPreviews}
                  maxFiles={4}
                  disabled={formLocked}
                />
              </div>
            </div>
          </FormSection>

          <FormSection icon={LockKeyhole} title="Digital product file">
            <ProductFileUpload
              title="Downloadable file"
              description="Only authorized purchasers will be able to download this product."
              kind="digital"
              files={digitalFile}
              onChange={setDigitalFile}
              disabled={formLocked}
            />

            <div className="mt-5 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">
              <ShieldCheck size={17} className="shrink-0" />

              <p>
                This file is stored privately and is not part of the public
                product gallery.
              </p>
            </div>
          </FormSection>

          <FormSection icon={Wallet} title="Pricing">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Regular price (BDT)">
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  min="0.01"
                  max="100000"
                  step="0.01"
                  required
                  placeholder="799"
                  className="input w-full"
                />
              </Field>

              <Field label="Discount price (optional)">
                <input
                  name="discountPrice"
                  type="number"
                  value={form.discountPrice}
                  onChange={handleChange}
                  min="0.01"
                  max="100000"
                  step="0.01"
                  placeholder="599"
                  className="input w-full"
                />
              </Field>
            </div>
          </FormSection>
        </fieldset>

        <aside className="space-y-5 xl:sticky xl:top-24">
          <div className="rounded-2xl border border-base-300 bg-base-100 p-6">
            <h2 className="font-bold">Submission summary</h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-slate-500">Product name</span>

                <span className="max-w-40 break-words text-right font-semibold">
                  {form.name || "Not entered"}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Thumbnail</span>

                <span>{thumbnail.length === 1 ? "Selected" : "Missing"}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Preview images</span>

                <span>{previews.length} / 4</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Digital file</span>

                <span>{digitalFile.length === 1 ? "Selected" : "Missing"}</span>
              </div>

              <div className="border-t border-base-300 pt-4">
                <p className="text-slate-500">Selling price</p>

                <p className="mt-2 text-3xl font-extrabold text-primary">
                  ৳
                  {(hasDiscount ? discount : regular || 0).toLocaleString(
                    "en-BD",
                  )}
                </p>

                {hasDiscount && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-slate-500 line-through">
                      ৳{regular.toLocaleString("en-BD")}
                    </span>

                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs text-emerald-700">
                      {discountPercentage}% off
                    </span>
                  </div>
                )}
              </div>
            </div>

            {(submission || busy || message) && (
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-xs">
                  <span>Upload progress</span>
                  <span>{progress}%</span>
                </div>

                <progress
                  className="progress progress-primary w-full"
                  value={progress}
                  max={100}
                />

                <p
                  role="status"
                  className="mt-2 break-words text-xs leading-5 text-slate-500"
                >
                  {message}
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={
                busy || Boolean(draft && !submission) || categories.length === 0
              }
              className="btn btn-primary mt-6 w-full"
            >
              {busy ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <PackagePlus size={18} />
              )}

              {busy
                ? "Processing..."
                : submission
                  ? "Retry submission"
                  : "Submit for approval"}
            </button>
          </div>

          <div className="rounded-2xl border border-violet-100 bg-violet-50 p-5">
            <div className="flex items-center gap-2 font-semibold text-violet-900">
              <ShieldCheck size={19} />
              Approval process
            </div>

            <p className="mt-3 text-xs leading-6 text-violet-800">
              All new products are reviewed by an administrator. Make sure the
              files and product information are accurate before submitting.
            </p>
          </div>
        </aside>
      </form>
    </motion.div>
  );
};

export default AddProductForm;
