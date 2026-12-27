"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  RefreshCw,
  CreditCard,
  ShoppingBag,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import {
  formatCartPrice,
  isLoginRequired,
  removeBuyerCartItems,
} from "@/lib/buyer-cart";

const getPresentation = (order, paymentStatus) => {
  if (order.status === "paid" && paymentStatus === "verified") {
    return {
      icon: CheckCircle,
      title: "Payment successful!",
      message:
        "Your payment has been verified successfully. Your purchased files are now available in My Purchases.",
      style: "bg-emerald-100 text-emerald-600",
      terminal: true,
    };
  }

  if (paymentStatus === "review_required") {
    return {
      icon: AlertTriangle,
      title: "Payment under review",
      message:
        "Your transaction requires additional verification. Do not pay again.",
      style: "bg-amber-100 text-amber-600",
      terminal: true,
    };
  }

  if (order.status === "failed") {
    return {
      icon: XCircle,
      title: "Payment failed",
      message: "Your payment was not completed. You may return to checkout.",
      style: "bg-red-100 text-red-600",
      terminal: true,
    };
  }

  if (order.status === "cancelled") {
    return {
      icon: XCircle,
      title: "Payment cancelled",
      message: "Your payment session was cancelled or expired.",
      style: "bg-amber-100 text-amber-600",
      terminal: true,
    };
  }

  return {
    icon: Clock,
    title: "Awaiting payment verification",
    message: "Your order is pending. You can check its current status below.",
    style: "bg-violet-100 text-primary",
    terminal: false,
  };
};

const PaymentPending = ({ orderId }) => {
  const router = useRouter();

  const [data, setData] = useState(null);

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true);

  const [busy, setBusy] = useState("");

  const [reload, setReload] = useState(0);

  const validId =
    typeof orderId === "string" && /^[a-fA-F0-9]{24}$/.test(orderId);

  useEffect(() => {
    if (!validId) return;

    let ignore = false;

    let running = false;

    let finished = false;

    const loadOrder = async () => {
      if (running || finished) return;

      running = true;

      try {
        const result = await apiFetch(`/api/orders/buyer/${orderId}`);

        if (ignore) return;

        setData(result);

        setError("");

        const presentation = getPresentation(
          result.order,
          result.paymentStatus,
        );

        finished = presentation.terminal;

        if (
          result.order.status === "paid" &&
          result.paymentStatus === "verified"
        ) {
          try {
            removeBuyerCartItems(
              result.order.buyerId,
              result.order.items.map((item) => item.productId),
            );
          } catch {
            toast.error(
              "Payment verified. Refresh your cart to check its items.",
            );
          }
        }
      } catch (error) {
        if (ignore) return;

        if (isLoginRequired(error)) {
          finished = true;

          router.replace(
            `/login?next=${encodeURIComponent(
              `/payment-result?orderId=${orderId}`,
            )}`,
          );

          return;
        }

        setError(error.message);
      } finally {
        running = false;

        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadOrder();

    const timer = setInterval(loadOrder, 5000);

    return () => {
      ignore = true;

      clearInterval(timer);
    };
  }, [orderId, router, validId, reload]);

  const handleAction = async (action) => {
    if (busy) return;

    setBusy(action);

    setError("");

    try {
      const result = await apiFetch(
        `/api/payments/buyer/${orderId}/${action}`,
        {
          method: "POST",
        },
      );

      if (action === "resume") {
        const gatewayURL = new URL(result.gatewayURL);

        if (
          gatewayURL.origin !== "https://sandbox.sslcommerz.com" ||
          gatewayURL.username ||
          gatewayURL.password
        ) {
          throw new Error("Invalid payment gateway URL.");
        }

        window.location.assign(gatewayURL.toString());

        return;
      }

      setReload((previous) => previous + 1);

      toast.success("Payment status checked.");
    } catch (error) {
      if (isLoginRequired(error)) {
        router.replace(
          `/login?next=${encodeURIComponent(
            `/payment-result?orderId=${orderId}`,
          )}`,
        );

        return;
      }

      setError(error.message);

      toast.error(error.message);
    } finally {
      setBusy("");
    }
  };

  if (!validId || (error && !data)) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold">Order unavailable</h1>

        <p className="mt-3 text-sm text-error">
          {error || "Invalid order information."}
        </p>

        {validId && (
          <button
            type="button"
            onClick={() => setReload((previous) => previous + 1)}
            className="btn btn-outline mt-5"
          >
            Try again
          </button>
        )}

        <div>
          <Link href="/explore-products" className="btn btn-primary mt-5">
            Back to marketplace
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading payment status"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (!data) return null;

  const { order, paymentStatus } = data;

  const presentation = getPresentation(order, paymentStatus);

  const StatusIcon = presentation.icon;

  const isVerifiedPurchase =
    order.status === "paid" && paymentStatus === "verified";

  const canResume =
    order.status === "pending" &&
    order.activeCheckout === true &&
    paymentStatus === "session_created";

  return (
    <main className="mx-auto max-w-xl px-4 py-16">
      <div className="rounded-3xl border border-base-300 bg-base-100 p-6 text-center sm:p-10">
        <div
          className={`mx-auto flex size-20 items-center justify-center rounded-full ${presentation.style}`}
        >
          <StatusIcon size={40} />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold">{presentation.title}</h1>

        <p className="mt-3 text-sm leading-7 text-base-content/60">
          {presentation.message}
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

            <strong className="capitalize">{order.status}</strong>
          </div>

          <div className="flex justify-between gap-3">
            <span>Payment status</span>

            <strong className="break-all text-right capitalize">
              {(paymentStatus || "pending").replaceAll("_", " ")}
            </strong>
          </div>

          <div className="flex justify-between gap-3 border-t border-base-300 pt-4">
            <span>Order amount</span>

            <strong className="text-xl text-primary">
              {formatCartPrice(order.totalInPaisa)}
            </strong>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-left">
          {order.items.map((item) => (
            <div
              key={item.productId}
              className="flex items-center justify-between gap-4 rounded-xl border border-base-300 p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold">{item.name}</p>

                <p className="mt-1 text-xs text-base-content/60">
                  {item.fileType}
                </p>
              </div>

              <p className="shrink-0 font-bold text-primary">
                {formatCartPrice(item.effectivePriceInPaisa)}
              </p>
            </div>
          ))}
        </div>

        {error && (
          <p role="alert" className="mt-5 text-sm text-error">
            {error}
          </p>
        )}

        <div className="mt-7 space-y-3">
          {isVerifiedPurchase && (
            <Link
              href="/dashboard/buyer/purchases"
              className="btn btn-primary w-full"
            >
              <ShoppingBag size={18} />
              Go to My Purchases
            </Link>
          )}

          {!presentation.terminal && (
            <button
              type="button"
              disabled={Boolean(busy)}
              onClick={() => handleAction("reconcile")}
              className="btn btn-outline btn-primary w-full"
            >
              {busy === "reconcile" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <RefreshCw size={18} />
              )}
              Check payment status
            </button>
          )}

          {canResume && (
            <button
              type="button"
              disabled={Boolean(busy)}
              onClick={() => handleAction("resume")}
              className="btn btn-primary w-full"
            >
              {busy === "resume" ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <CreditCard size={18} />
              )}
              Resume payment
            </button>
          )}

          {(order.status === "failed" || order.status === "cancelled") &&
            paymentStatus !== "review_required" && (
              <Link href="/cart" className="btn btn-primary w-full">
                Return to cart
              </Link>
            )}

          <Link href="/explore-products" className="btn btn-ghost w-full">
            Continue exploring
          </Link>
        </div>
      </div>
    </main>
  );
};

export default PaymentPending;
