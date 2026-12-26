"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { Clock, ArrowRight } from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import { formatCartPrice } from "@/lib/buyer-cart";

const ActiveCheckoutNotice = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    let ignore = false;

    const loadOrder = async () => {
      try {
        const data = await apiFetch("/api/orders/buyer/active");

        if (!ignore) {
          setOrder(data.activeOrder);
        }
      } catch {
        // The protected checkout API independently
        // checks whether an active order exists.
      }
    };

    loadOrder();

    return () => {
      ignore = true;
    };
  }, []);

  if (!order) return null;

  return (
    <section className="mb-6 flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <Clock size={24} className="shrink-0 text-amber-600" />

        <div>
          <h2 className="font-bold text-amber-900">
            You have an unfinished checkout
          </h2>

          <p className="mt-1 text-sm text-amber-800">
            Check or resume your existing order of{" "}
            {formatCartPrice(order.totalInPaisa)}.
          </p>
        </div>
      </div>

      <Link
        href={`/payment-result?orderId=${order.orderId}`}
        className="btn btn-outline btn-sm"
      >
        View existing order
        <ArrowRight size={16} />
      </Link>
    </section>
  );
};

export default ActiveCheckoutNotice;
