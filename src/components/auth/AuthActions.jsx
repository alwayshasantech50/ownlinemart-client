"use client";

import Link from "next/link";

import { ChevronDown, LayoutDashboard, LoaderCircle } from "lucide-react";

import { authClient } from "@/lib/auth-client";

import { getDashboardPath } from "@/lib/auth-navigation";

import UserAvatar from "./UserAvatar";
import LogoutButton from "./LogoutButton";

const AuthActions = ({ mobile = false, onNavigate }) => {
  const { data: session, isPending, error, refetch } = authClient.useSession();

  const user = session?.user;

  if (isPending) {
    return (
      <div
        role="status"
        className="flex items-center gap-2 text-sm text-base-content/60"
      >
        <LoaderCircle
          size={19}
          className="animate-spin motion-reduce:animate-none"
        />
        Checking account...
      </div>
    );
  }

  if (error) {
    return (
      <button
        type="button"
        onClick={() => refetch()}
        className="btn btn-sm btn-outline"
      >
        Retry account check
      </button>
    );
  }

  if (!user) {
    return (
      <div className={`flex gap-3 ${mobile ? "flex-col" : "items-center"}`}>
        <Link
          href="/login"
          onClick={onNavigate}
          className="btn btn-ghost rounded-xl"
        >
          Login
        </Link>

        <Link
          href="/register"
          onClick={onNavigate}
          className="btn btn-primary rounded-xl"
        >
          Register
        </Link>
      </div>
    );
  }

  const dashboardPath = getDashboardPath(user.role) || "/unauthorized";

  const activeAccount = user.accountStatus === "active";

  if (mobile) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-3 rounded-2xl bg-base-200 p-4">
          <UserAvatar user={user} />

          <div className="min-w-0">
            <p className="truncate text-sm font-bold">{user.name}</p>

            <p className="mt-1 text-xs capitalize text-base-content/60">
              {user.role} account
            </p>
          </div>
        </div>

        {activeAccount && (
          <Link
            href={dashboardPath}
            onClick={onNavigate}
            className="btn btn-primary w-full rounded-xl"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </Link>
        )}

        <LogoutButton
          onLogout={onNavigate}
          className="w-full justify-center border border-base-300 hover:bg-base-200"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      {activeAccount && (
        <Link href={dashboardPath} className="btn btn-ghost rounded-xl">
          <LayoutDashboard size={17} />
          Dashboard
        </Link>
      )}

      <details className="dropdown dropdown-end">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-base-300 p-1.5 pr-3 hover:bg-base-200">
          <UserAvatar user={user} />

          <span className="max-w-28 truncate text-sm font-semibold">
            {user.name}
          </span>

          <ChevronDown size={16} className="text-base-content/60" />
        </summary>

        <div className="dropdown-content z-50 mt-3 w-64 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-lg">
          <div className="border-b border-base-300 px-3 pb-4 pt-2">
            <p className="truncate text-sm font-bold">{user.name}</p>

            <p className="mt-1 truncate text-xs text-base-content/60">
              {user.email}
            </p>

            <span className="badge badge-primary badge-soft mt-3 capitalize">
              {user.role}
            </span>
          </div>

          {!activeAccount && (
            <p className="p-3 text-sm text-red-600">
              Your account is restricted.
            </p>
          )}

          <LogoutButton className="mt-2 w-full text-red-600 hover:bg-red-50" />
        </div>
      </details>
    </div>
  );
};

export default AuthActions;
