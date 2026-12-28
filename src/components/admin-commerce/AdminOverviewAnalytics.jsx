"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Banknote,
  Wallet,
  Percent,
  ShoppingBag,
  ReceiptText,
  ShieldAlert,
  CreditCard,
  PackageCheck,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import DashboardOverviewMotion from "@/components/animations/DashboardOverviewMotion";

import {
  formatAdminMoney,
  AdminStatCard,
  AdminStatusPanel,
  AdminRevenueChart,
  AdminOrdersTable,
  AdminPaymentsTable,
} from "./AdminCommerceUI";

const AdminOverviewAnalytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadOverview = async () => {
      setLoading(true);
      setError("");

      try {
        const result = await apiFetch("/api/admin/commerce/overview");

        if (!ignore) {
          setData(result);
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

    loadOverview();

    return () => {
      ignore = true;
    };
  }, [reload]);

  if (loading) {
    return (
      <div className="flex min-h-60 items-center justify-center">
        <span
          role="status"
          aria-label="Loading admin overview"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
        <p role="alert" className="font-semibold text-error">
          {error}
        </p>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-primary mt-4"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  if (!data) return null;

  const {
    currency,
    summary,
    orderStatuses,
    paymentStatuses,
    monthly,
    recentOrders,
    recentPayments,
  } = data;

  return (
    <DashboardOverviewMotion className="mt-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold">Marketplace performance</h2>

        <button
          type="button"
          onClick={() => setReload((previous) => previous + 1)}
          className="btn btn-outline btn-sm"
        >
          <RefreshCw size={15} />
          Refresh
        </button>
      </div>

      <div
        data-overview-grid
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <AdminStatCard
          title="Gross marketplace sales"
          value={formatAdminMoney(summary.grossInPaisa, currency)}
          description="Total verified sandbox sales"
          icon={Banknote}
          iconStyle="bg-emerald-100 text-emerald-700"
        />

        <AdminStatCard
          title="Platform commission"
          value={formatAdminMoney(summary.platformCommissionInPaisa, currency)}
          description="Recorded marketplace earnings"
          icon={Percent}
          iconStyle="bg-violet-100 text-violet-700"
        />

        <AdminStatCard
          title="Seller earnings"
          value={formatAdminMoney(summary.sellerEarningsInPaisa, currency)}
          description="Combined net seller earnings"
          icon={Wallet}
          iconStyle="bg-teal-100 text-teal-700"
        />

        <AdminStatCard
          title="Verified orders"
          value={summary.verifiedOrders}
          description="Orders with matching verified payments"
          icon={ShoppingBag}
          iconStyle="bg-blue-100 text-blue-700"
        />

        <AdminStatCard
          title="Total orders"
          value={summary.totalOrders}
          description="Orders across all statuses"
          icon={ReceiptText}
          iconStyle="bg-sky-100 text-sky-700"
        />

        <AdminStatCard
          title="Payment records"
          value={summary.totalPayments}
          description="All recorded payment transactions"
          icon={CreditCard}
          iconStyle="bg-indigo-100 text-indigo-700"
        />

        <AdminStatCard
          title="Products sold"
          value={summary.totalProductsSold}
          description="Products in verified paid orders"
          icon={PackageCheck}
          iconStyle="bg-emerald-100 text-emerald-700"
        />

        <AdminStatCard
          title="Payments under review"
          value={summary.reviewRequiredPayments}
          description="Transactions requiring investigation"
          icon={ShieldAlert}
          iconStyle="bg-orange-100 text-orange-700"
        />
      </div>

      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-base-content/75">
        Financial totals are based on verified sandbox transactions.
        Risk-review, failed and cancelled payments are excluded from revenue.
        These records do not represent actual bank settlements.
      </div>

      <AdminRevenueChart monthly={monthly} currency={currency} />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <AdminStatusPanel title="Order status" statuses={orderStatuses} />

        <AdminStatusPanel title="Payment status" statuses={paymentStatuses} />
      </div>

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Recent orders</h2>

          <Link
            href="/dashboard/admin/orders"
            className="flex items-center gap-1 text-sm font-semibold text-primary"
          >
            View all orders
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <AdminOrdersTable orders={recentOrders} />
      </section>

      <section className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">Recent payments</h2>

          <Link
            href="/dashboard/admin/payments"
            className="flex items-center gap-1 text-sm font-semibold text-primary"
          >
            View all payments
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <AdminPaymentsTable payments={recentPayments} />
      </section>
    </DashboardOverviewMotion>
  );
};

export default AdminOverviewAnalytics;
