"use client";

import { useState } from "react";
import toast from "react-hot-toast";

import { ArrowRight, LoaderCircle } from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

const SellerApplicationForm = ({ application, onSubmitted }) => {
  const [submitting, setSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    const form = new FormData(event.currentTarget);

    const values = {
      storeName: form.get("storeName").trim(),

      storeDescription: form.get("storeDescription").trim(),

      assetFocus: form.get("assetFocus").trim(),

      portfolioUrl: form.get("portfolioUrl").trim(),
    };

    setSubmitting(true);
    setErrorMessage("");

    try {
      const data = await apiFetch("/api/seller-applications", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(values),
      });

      onSubmitted(data.application);

      toast.success(data.message);
    } catch (error) {
      const message = error.message || "Unable to submit your application.";

      setErrorMessage(message);
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-7 space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="store-name"
            className="mb-2 block text-sm font-semibold"
          >
            Store name
          </label>

          <input
            id="store-name"
            name="storeName"
            defaultValue={application?.storeName || ""}
            type="text"
            minLength={3}
            maxLength={60}
            placeholder="Your creative store"
            required
            disabled={submitting}
            className="input h-12 w-full rounded-xl"
          />
        </div>

        <div>
          <label
            htmlFor="asset-focus"
            className="mb-2 block text-sm font-semibold"
          >
            Digital asset focus
          </label>

          <input
            id="asset-focus"
            name="assetFocus"
            defaultValue={application?.assetFocus || ""}
            type="text"
            minLength={3}
            maxLength={100}
            placeholder="UI kits, templates, graphics..."
            required
            disabled={submitting}
            className="input h-12 w-full rounded-xl"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="store-description"
          className="mb-2 block text-sm font-semibold"
        >
          Store description
        </label>

        <textarea
          id="store-description"
          name="storeDescription"
          defaultValue={application?.storeDescription || ""}
          minLength={20}
          maxLength={600}
          rows={5}
          placeholder="Describe your creative work and the products you plan to publish."
          required
          disabled={submitting}
          className="textarea min-h-32 w-full rounded-xl leading-7"
        />

        <p className="mt-2 text-xs text-base-content/55">
          Between 20 and 600 characters.
        </p>
      </div>

      <div>
        <label
          htmlFor="portfolio-url"
          className="mb-2 block text-sm font-semibold"
        >
          Portfolio URL (optional)
        </label>

        <input
          id="portfolio-url"
          name="portfolioUrl"
          defaultValue={application?.portfolioUrl || ""}
          type="url"
          maxLength={2048}
          placeholder="https://your-portfolio.com"
          disabled={submitting}
          className="input h-12 w-full rounded-xl"
        />
      </div>

      <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
        <p className="text-sm leading-7 text-violet-900">
          Your application will be reviewed by an administrator. Seller features
          become available only after approval.
        </p>
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary min-h-12 w-full rounded-xl sm:w-auto sm:px-7"
      >
        {submitting ? (
          <LoaderCircle
            size={19}
            className="animate-spin motion-reduce:animate-none"
          />
        ) : (
          <ArrowRight size={19} />
        )}

        {submitting
          ? "Submitting application..."
          : application?.status === "rejected"
            ? "Resubmit application"
            : "Submit application"}
      </button>
    </form>
  );
};

export default SellerApplicationForm;
