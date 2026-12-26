"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { Clock, ShieldCheck } from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import { formatCartPrice, isLoginRequired } from "@/lib/buyer-cart";

const PaymentPending = ({ orderId }) => {
  const router = useRouter();

  const [data, setData] = useState(null);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true);

  const validId =
    typeof orderId === "string" && /^[a-fA-F0-9]{24}$/.test(orderId);

  useEffect(() => {
    if (!validId) return;

    let ignore = false;

    const loadOrder = async () => {
      try {
        const result = await apiFetch(`/api/orders/buyer/${orderId}`);

        if (!ignore) {
          setData(result);
        }
      } catch (error) {
        if (ignore) return;

        if (isLoginRequired(error)) {
          const destination = `/payment-result?orderId=${orderId}`;

          router.replace(`/login?next=${encodeURIComponent(destination)}`);

          return;
        }

        setError(error.message);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadOrder();

    return () => {
      ignore = true;
    };
  }, [orderId, router, validId]);

  if (!validId || error) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold">Order unavailable</h1>

        <p className="mt-3 text-sm text-error">
          {error || "Invalid order information."}
        </p>

        <Link href="/explore-products" className="btn btn-primary mt-6">
          Back to marketplace
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading order"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (!data) return null;

  const { order, paymentStatus } = data;

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <div className="rounded-3xl border border-base-300 bg-base-100 p-8 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <Clock size={40} />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold">Payment status</h1>

        <p className="mt-3 text-sm leading-7 text-base-content/60">
          Your order has been recorded. Payment must be verified before your
          purchased products become available.
        </p>

        <div className="mt-6 space-y-4 rounded-xl bg-base-200 p-5 text-left text-sm">
          <div>
            <p className="text-base-content/60">Order ID</p>

            <p className="mt-1 break-all font-medium">{order._id}</p>
          </div>

          <div>
            <p className="text-base-content/60">Transaction ID</p>

            <p className="mt-1 break-all font-medium">{order.transactionId}</p>
          </div>

          <div className="flex justify-between gap-3">
            <span>Order status</span>

            <strong>{order.status}</strong>
          </div>

          <div className="flex justify-between gap-3">
            <span>Payment status</span>

            <strong className="break-all text-right">
              {paymentStatus || "Pending"}
            </strong>
          </div>

          <div className="flex justify-between gap-3 border-t border-base-300 pt-4">
            <span>Order amount</span>

            <strong className="text-primary">
              {formatCartPrice(order.totalInPaisa)}
            </strong>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-base-content/60">
          <ShieldCheck size={18} />
          Payment verification required
        </div>

        <Link href="/explore-products" className="btn btn-primary mt-7">
          Return to marketplace
        </Link>
      </div>
    </main>
  );
};

export default PaymentPending;
