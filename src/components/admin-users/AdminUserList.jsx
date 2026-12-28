"use client";

import { motion, useReducedMotion } from "motion/react";

import {
  Users,
  ShoppingBag,
  Store,
  ShieldCheck,
  UserCheck,
  UserX,
  Ban,
  LockKeyhole,
  PackageSearch,
  Eye,
  RefreshCw,
} from "lucide-react";

const roleStyles = {
  buyer: "bg-blue-100 text-blue-700",
  seller: "bg-emerald-100 text-emerald-700",
  admin: "bg-violet-100 text-violet-700",
};

const statusStyles = {
  active: "bg-emerald-100 text-emerald-700",
  blocked: "bg-red-100 text-red-700",
};

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

const getInitials = (name) =>
  String(name || "User")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("") || "U";

export const AdminUserStatistics = ({ statistics }) => {
  const reduceMotion = useReducedMotion();

  const cards = [
    {
      title: "Total users",
      value: statistics?.totalUsers,
      icon: Users,
      color: "bg-violet-100 text-violet-700",
    },
    {
      title: "Buyers",
      value: statistics?.buyers,
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-700",
    },
    {
      title: "Sellers",
      value: statistics?.sellers,
      icon: Store,
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      title: "Administrators",
      value: statistics?.admins,
      icon: ShieldCheck,
      color: "bg-amber-100 text-amber-700",
    },
    {
      title: "Active users",
      value: statistics?.activeUsers,
      icon: UserCheck,
      color: "bg-emerald-100 text-emerald-700",
    },
    {
      title: "Inactive users",
      value: statistics?.inactiveUsers,
      icon: UserX,
      color: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.article
            key={card.title}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.35,
              delay: reduceMotion ? 0 : index * 0.05,
            }}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            className="min-w-0 rounded-2xl border border-base-300 bg-base-100 p-4 transition-shadow hover:shadow-md sm:p-5"
          >
            <span
              className={`flex size-11 items-center justify-center rounded-xl ${card.color}`}
            >
              <Icon size={22} aria-hidden="true" />
            </span>

            <p className="mt-4 text-2xl font-extrabold sm:text-3xl">
              {card.value ?? "—"}
            </p>

            <p className="mt-1 text-xs font-medium text-base-content/60 sm:text-sm">
              {card.title}
            </p>
          </motion.article>
        );
      })}
    </div>
  );
};

const UserAvatar = ({ name }) => (
  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
    {getInitials(name)}
  </div>
);

export const AdminUserList = ({
  users = [],
  administratorId,
  onChangeStatus,
  onChangeRole,
  onViewDetails,
  saving,
}) => {
  const reduceMotion = useReducedMotion();

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-5 py-16 text-center">
        <PackageSearch size={42} className="mx-auto text-primary" />

        <h3 className="mt-4 text-lg font-bold">No users found</h3>

        <p className="mt-2 text-sm text-base-content/60">
          Try another search or adjust the filters.
        </p>
      </div>
    );
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
      {/* Desktop column headings */}

      <div className="hidden gap-4 border-b border-base-300 bg-base-200/60 px-5 py-4 text-xs font-bold uppercase tracking-wide text-base-content/60 xl:gridxl:grid-cols-[minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.8fr)]">
        <span>User</span>
        <span>Role</span>
        <span>Status</span>
        <span>Joined</span>
        <span className="text-right">Action</span>
      </div>

      <ul className="divide-y divide-base-300">
        {users.map((user, index) => {
          const isCurrentAdmin = user.id === administratorId;

          const canManage =
            ["buyer", "seller", "admin"].includes(user.role) &&
            ["active", "blocked"].includes(user.accountStatus) &&
            !isCurrentAdmin;

          const isBlocked = user.accountStatus === "blocked";

          const canChangeRole = canManage && !isBlocked;
          return (
            <motion.li
              key={user.id}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
                delay: reduceMotion ? 0 : index * 0.025,
              }}
              className="grid grid-cols-2 gap-4 p-4 transition-colors hover:bg-violet-50/50 xl:grid-cols-[minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1.8fr)] xl:items-center xl:px-5"
            >
              {/* User information */}

              <div className="col-span-2 flex min-w-0 items-center gap-3 xl:col-span-1">
                <UserAvatar name={user.name} />

                <div className="min-w-0">
                  <p className="break-words text-sm font-bold">{user.name}</p>

                  <p className="mt-1 break-all text-xs text-base-content/60">
                    {user.email}
                  </p>

                  {user.emailVerified && (
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <ShieldCheck size={12} />
                      Email verified
                    </span>
                  )}
                </div>
              </div>

              {/* User role */}

              <div>
                <p className="mb-2 text-xs text-base-content/50 xl:hidden">
                  Role
                </p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    roleStyles[user.role] || "bg-base-200"
                  }`}
                >
                  {user.role}
                </span>
              </div>

              {/* Account status */}

              <div>
                <p className="mb-2 text-xs text-base-content/50 xl:hidden">
                  Status
                </p>

                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                    statusStyles[user.accountStatus] || "bg-base-200"
                  }`}
                >
                  {user.accountStatus}
                </span>
              </div>

              {/* Joining date */}

              <div>
                <p className="mb-2 text-xs text-base-content/50 xl:hidden">
                  Joined
                </p>

                <p className="text-xs font-medium">
                  {formatDate(user.createdAt)}
                </p>
              </div>

              {/* Account management */}

              <div className="col-span-2 flex flex-wrap items-center justify-end gap-2 xl:col-span-1">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => onViewDetails(user)}
                  className="btn btn-sm btn-ghost rounded-lg"
                >
                  <Eye size={15} />
                  Details
                </button>

                {canManage ? (
                  <>
                    <button
                      type="button"
                      disabled={saving || !canChangeRole}
                      onClick={() => onChangeRole(user)}
                      title={
                        isBlocked
                          ? "Reactivate this account before changing its role"
                          : "Change user role"
                      }
                      className="btn btn-sm btn-outline btn-primary rounded-lg"
                    >
                      <RefreshCw size={15} />
                      Change Role
                    </button>

                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => onChangeStatus(user)}
                      className={`btn btn-sm btn-outline rounded-lg ${
                        isBlocked ? "btn-success" : "btn-error"
                      }`}
                    >
                      {isBlocked ? <UserCheck size={15} /> : <Ban size={15} />}

                      {isBlocked ? "Reactivate" : "Block"}
                    </button>
                  </>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-base-content/50">
                    <LockKeyhole size={14} />

                    {isCurrentAdmin ? "Your account" : "Unavailable"}
                  </span>
                )}
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
};
