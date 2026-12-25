"use client";

import Link from "next/link";
import { ArrowLeft, X } from "lucide-react";

import Logo from "@/components/shared/Logo";

import {
  dashboardNavigation,
  getActiveDashboardLink,
} from "@/lib/dashboard-navigation";

import DashboardIcon from "./DashboardIcon";

const DashboardSidebar = ({ role, pathname, onNavigate, onClose }) => {
  const links = dashboardNavigation[role] || [];

  const currentLink = getActiveDashboardLink(role, pathname);

  return (
    <div className="flex h-full w-full flex-col bg-[#21143f] text-white">
      <div className="flex min-h-22 items-center justify-between gap-3 border-b border-white/10 px-6">
        <Logo light={true} />

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dashboard navigation"
            className="cursor-pointer rounded-lg p-2 text-violet-200 hover:bg-white/10"
          >
            <X size={22} />
          </button>
        )}
      </div>

      <div className="px-6 pb-4 pt-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
          {role} dashboard
        </p>
      </div>

      <nav
        aria-label={`${role} dashboard navigation`}
        className="flex-1 space-y-2 overflow-y-auto px-4 pb-5"
      >
        {links.map((link) => {
          const active = currentLink?.href === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              prefetch={false}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-200 motion-reduce:transition-none ${
                active
                  ? "bg-violet-600 text-white shadow-lg shadow-violet-950/20"
                  : "text-violet-200 hover:bg-white/10 hover:text-white"
              }`}
            >
              <DashboardIcon
                name={link.icon}
                size={20}
                className={active ? "text-white" : "text-violet-300"}
              />

              <span className="flex-1">{link.name}</span>

              {active && <span className="size-1.5 rounded-full bg-white" />}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-violet-200 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ArrowLeft size={19} />
          Back to marketplace
        </Link>
      </div>
    </div>
  );
};

export default DashboardSidebar;
