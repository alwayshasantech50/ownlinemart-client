"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { dashboardNavigation } from "@/lib/dashboard-navigation";

import DashboardIcon from "./DashboardIcon";

const iconColors = {
  purchases: "bg-blue-100 text-blue-700",
  downloads: "bg-emerald-100 text-emerald-700",
  reviews: "bg-amber-100 text-amber-700",
  wishlist: "bg-rose-100 text-rose-700",
  profile: "bg-violet-100 text-violet-700",
  addProduct: "bg-violet-100 text-violet-700",
  products: "bg-sky-100 text-sky-700",
  sales: "bg-emerald-100 text-emerald-700",
  earnings: "bg-amber-100 text-amber-700",
  users: "bg-blue-100 text-blue-700",
  sellers: "bg-teal-100 text-teal-700",
  payments: "bg-emerald-100 text-emerald-700",
};

const DashboardShortcuts = ({ role }) => {
  const reduceMotion = useReducedMotion();

  const links = (dashboardNavigation[role] || []).filter(
    (link) => link.href !== `/dashboard/${role}`,
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
      {links.map((link, index) => (
        <motion.div
          key={link.href}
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
            duration: 0.35,
            delay: reduceMotion ? 0 : index * 0.05,
          }}
          whileHover={reduceMotion ? undefined : { y: -4 }}
        >
          <Link
            href={link.href}
            prefetch={false}
            className="group flex h-full flex-col rounded-3xl border border-base-300 bg-base-100 p-6 transition-shadow hover:shadow-md"
          >
            <span
              className={`flex size-13 items-center justify-center rounded-2xl ${
                iconColors[link.icon] || "bg-violet-100 text-violet-700"
              }`}
            >
              <DashboardIcon name={link.icon} size={24} />
            </span>

            <h2 className="mt-5 text-lg font-extrabold">{link.name}</h2>

            <p className="mt-2 flex-1 text-sm leading-7 text-base-content/65">
              {link.description}
            </p>

            <div className="mt-6 flex items-center justify-between text-sm font-bold text-primary">
              Open section
              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardShortcuts;
