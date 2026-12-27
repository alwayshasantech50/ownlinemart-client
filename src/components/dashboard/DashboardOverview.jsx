import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { requireDashboardUser } from "@/lib/require-dashboard-user";

import DashboardOverviewMotion from "@/components/animations/DashboardOverviewMotion";

import DashboardShortcuts from "./DashboardShortcuts";

const overviewContent = {
  buyer: {
    description:
      "Manage your purchases, access your digital downloads and discover resources for your next creative project.",

    action: "Explore products",

    actionHref: "/explore-products",
  },

  seller: {
    description:
      "Manage your digital products, monitor sales and grow your creative business on OwnlineMart.",

    action: "Add a product",

    actionHref: "/dashboard/seller/products/add",
  },

  admin: {
    description:
      "Manage marketplace users, review seller applications and monitor platform activity.",

    action: "Review products",

    actionHref: "/dashboard/admin/products",
  },
};

const DashboardOverview = async ({ role, children }) => {
  const user = await requireDashboardUser(role);

  const content = overviewContent[role];

  return (
    <DashboardOverviewMotion>
      <div className="relative overflow-hidden rounded-3xl bg-[#21143f] px-7 py-10 text-white sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-28 size-80 rounded-full bg-violet-500/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-12 size-40 rounded-full bg-fuchsia-500/10 blur-3xl"
        />

        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
            {role} overview
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Welcome, {user.name}.
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
            {content.description}
          </p>

          <Link
            href={content.actionHref}
            prefetch={false}
            className="btn mt-7 rounded-xl border-0 bg-white font-bold text-violet-900 transition-all duration-300 hover:-translate-y-1 hover:bg-violet-100 active:translate-y-0 active:scale-95 motion-reduce:transform-none motion-reduce:transition-none"
          >
            {content.action}

            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {children}

      <div className="mt-9">
        <h2 className="mb-5 text-xl font-extrabold">Quick access</h2>

        <DashboardShortcuts role={role} />
      </div>
    </DashboardOverviewMotion>
  );
};

export default DashboardOverview;
