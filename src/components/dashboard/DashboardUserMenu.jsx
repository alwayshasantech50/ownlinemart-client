"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronDown, UserRound } from "lucide-react";

import UserAvatar from "@/components/auth/UserAvatar";
import LogoutButton from "@/components/auth/LogoutButton";

const DashboardUserMenu = ({ user, role }) => {
  const menuRef = useRef(null);

  const closeMenu = () => {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  };

  return (
    <details
      ref={menuRef}
      className="dropdown dropdown-end"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-full border border-base-300 bg-base-100 p-1.5 pr-3 transition-colors hover:bg-base-200">
        <UserAvatar user={user} />

        <div className="hidden min-w-0 text-left sm:block">
          <p className="max-w-32 truncate text-sm font-bold">{user.name}</p>

          <p className="mt-0.5 text-xs capitalize text-base-content/60">
            {role}
          </p>
        </div>

        <ChevronDown size={16} className="text-base-content/60" />
      </summary>

      <div className="dropdown-content z-50 mt-3 w-64 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-xl">
        <div className="border-b border-base-300 px-3 pb-4 pt-2">
          <p className="truncate text-sm font-bold">{user.name}</p>

          <p className="mt-1 truncate text-xs text-base-content/60">
            {user.email}
          </p>

          <span className="badge badge-primary badge-soft mt-3 capitalize">
            {role}
          </span>
        </div>

        <Link
          href={`/dashboard/${role}/profile`}
          prefetch={false}
          onClick={closeMenu}
          className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold hover:bg-base-200"
        >
          <UserRound size={18} />
          My profile
        </Link>

        <LogoutButton
          onLogout={closeMenu}
          className="w-full text-red-600 hover:bg-red-50"
        />
      </div>
    </details>
  );
};

export default DashboardUserMenu;
