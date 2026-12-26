"use client";

import { useState } from "react";

import { useRouter } from "next/navigation";

import { CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { formatCartPrice, isLoginRequired } from "@/lib/buyer-cart";

const initialBilling = {
  phone: "",
  address: "",
  city: "",
  state: "",
  postcode: "",
  country: "Bangladesh",
};

const fields = [
  {
    name: "phone",
    label: "Phone number",
    placeholder: "01XXXXXXXXX",
    type: "tel",
    maxLength: 20,
  },
  {
    name: "address",
    label: "Billing address",
    placeholder: "Street or residential address",
    maxLength: 50,
  },
  {
    name: "city",
    label: "City",
    placeholder: "Dhaka",
    maxLength: 50,
  },
  {
    name: "state",
    label: "State or division",
    placeholder: "Dhaka",
    maxLength: 50,
  },
  {
    name: "postcode",
    label: "Postal code",
    placeholder: "1200",
    maxLength: 30,
  },
  {
    name: "country",
    label: "Country",
    placeholder: "Bangladesh",
    maxLength: 50,
  },
];

const SSLCheckoutForm = ({ items, summary, onRefresh }) => {
  const router = useRouter();

  const [billing, setBilling] = useState(initialBilling);

  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setBilling((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePayment = async (event) => {
    event.preventDefault();

    if (busy) return;

    setBusy(true);

    setError("");

    try {
      const data = await apiFetch("/api/payments/buyer/initiate", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          productIds: items.map((product) => product.productId),

          expectedTotalInPaisa: summary.totalInPaisa,

          billing,
        }),
      });

      const gatewayURL = new URL(data.gatewayURL);

      if (
        gatewayURL.origin !== "https://sandbox.sslcommerz.com" ||
        gatewayURL.username ||
        gatewayURL.password
      ) {
        throw new Error("Invalid payment gateway URL.");
      }

      toast.success("Redirecting to SSLCommerz...");

      window.location.assign(gatewayURL.toString());
    } catch (error) {
      if (isLoginRequired(error)) {
        const destination = window.location.pathname + window.location.search;

        router.push(`/login?next=${encodeURIComponent(destination)}`);

        return;
      }

      setError(error.message);

      toast.error(error.message);

      setBusy(false);
    }
  };

  return (
    <section className="rounded-2xl border border-base-300 bg-base-100 p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-xl bg-violet-100 text-primary">
          <CreditCard size={24} />
        </div>

        <div>
          <h2 className="text-xl font-bold">Billing information</h2>

          <p className="mt-1 text-xs text-base-content/60">
            Complete your information to proceed.
          </p>
        </div>
      </div>

      <form onSubmit={handlePayment} className="space-y-6">
        <fieldset disabled={busy} className="grid gap-5 sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field.name}
              className={
                field.name === "address" ? "block sm:col-span-2" : "block"
              }
            >
              <span className="mb-2 block text-sm font-semibold">
                {field.label}
              </span>

              <input
                type={field.type || "text"}
                name={field.name}
                value={billing[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                maxLength={field.maxLength}
                required
                className="input w-full"
              />
            </label>
          ))}
        </fieldset>

        <div className="rounded-xl border border-base-300 p-5">
          <h3 className="mb-4 font-bold">Payment method</h3>

          <div className="flex items-center gap-3 rounded-xl border border-primary bg-violet-50 p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white">
              <CreditCard size={20} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="font-bold text-violet-900">SSLCommerz</p>

              <p className="mt-1 text-xs text-violet-700">
                Card, mobile banking and other available payment methods
              </p>
            </div>

            <ShieldCheck size={22} className="shrink-0 text-primary" />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <p className="text-sm text-red-700">{error}</p>

            <button
              type="button"
              onClick={onRefresh}
              className="mt-3 text-sm font-semibold text-primary hover:underline"
            >
              Refresh checkout
            </button>
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="btn btn-primary w-full"
        >
          {busy ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            <LockKeyhole size={19} />
          )}

          {busy
            ? "Preparing payment..."
            : `Pay ${formatCartPrice(summary.totalInPaisa)}`}
        </button>

        <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-800">
          <ShieldCheck size={19} className="mt-0.5 shrink-0" />

          <p>
            Sandbox test environment. No real payment is required. Your payment
            details will be entered on the hosted payment gateway.
          </p>
        </div>
      </form>
    </section>
  );
};

export default SSLCheckoutForm;
