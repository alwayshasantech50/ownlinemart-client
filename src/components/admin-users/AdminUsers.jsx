"use client";

import { useEffect, useRef, useState } from "react";

import { motion, useReducedMotion } from "motion/react";

import {
  Search,
  RefreshCw,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  ShieldCheck,
  UserCheck,
  Ban,
  Eye,
} from "lucide-react";

import toast from "react-hot-toast";

import { apiFetch } from "@/lib/api-fetch";

import { authClient } from "@/lib/auth-client";

import { AdminUserStatistics, AdminUserList } from "./AdminUserList";

const initialFilters = {
  search: "",
  role: "all",
  status: "all",
};

const PAGE_SIZE = 10;

const allowedRoles = ["buyer", "seller", "admin"];

const formatDate = (value) => {
  if (!value) return "Unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Unavailable";
  }

  return date.toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });
};

// Account management dialog.

const AdminUserDialog = ({
  dialogRef,
  user,
  action,
  newRole,
  saving,
  onChangeRole,
  onConfirm,
  onClose,
}) => {
  const isDetails = action === "details";

  const isRoleChange = action === "role";

  const isBlocking = user?.accountStatus === "active";

  const title = isDetails
    ? "User Details"
    : isRoleChange
      ? "Change User Role"
      : isBlocking
        ? "Block user account?"
        : "Reactivate user account?";

  const description = isDetails
    ? "View the selected user's marketplace account information."
    : isRoleChange
      ? "Update the selected user's marketplace permissions."
      : isBlocking
        ? "This user will be signed out and restricted from protected marketplace features."
        : "This user will regain access and can sign in again.";

  const canConfirm =
    Boolean(user) &&
    !saving &&
    (action === "status" ||
      (isRoleChange &&
        user.accountStatus === "active" &&
        allowedRoles.includes(newRole) &&
        newRole !== user.role));

  const details = [
    {
      label: "User ID",
      value: user?.id,
    },
    {
      label: "Current role",
      value: user?.role,
    },
    {
      label: "Account status",
      value: user?.accountStatus,
    },
    {
      label: "Email verified",
      value: user?.emailVerified ? "Yes" : "No",
    },
    {
      label: "Registration date",
      value: formatDate(user?.createdAt),
    },
    {
      label: "Last updated",
      value: formatDate(user?.updatedAt),
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="user-management-title"
      aria-describedby="user-management-description"
      className="modal"
      onClose={onClose}
      onCancel={(event) => {
        if (saving) {
          event.preventDefault();
        }
      }}
    >
      <div className="modal-box max-w-lg rounded-3xl p-6 sm:p-8">
        <div
          className={`mx-auto flex size-16 items-center justify-center rounded-full ${
            isDetails || isRoleChange
              ? "bg-violet-100 text-violet-700"
              : isBlocking
                ? "bg-red-100 text-red-600"
                : "bg-emerald-100 text-emerald-600"
          }`}
        >
          {isDetails ? (
            <Eye size={30} />
          ) : isRoleChange ? (
            <ShieldCheck size={30} />
          ) : isBlocking ? (
            <Ban size={30} />
          ) : (
            <UserCheck size={30} />
          )}
        </div>

        <h2
          id="user-management-title"
          className="mt-5 text-center text-xl font-extrabold"
        >
          {title}
        </h2>

        <p
          id="user-management-description"
          className="mt-3 text-center text-sm leading-7 text-base-content/70"
        >
          {description}
        </p>

        {user && (
          <div className="mt-5 rounded-xl bg-base-200 p-4 text-center">
            <p className="break-words font-bold">{user.name}</p>

            <p className="mt-1 break-all text-xs text-base-content/60">
              {user.email}
            </p>

            <span className="mt-3 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold capitalize text-violet-700">
              {user.role}
            </span>
          </div>
        )}

        {/* View user details */}

        {isDetails && (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {details.map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-base-300 p-3"
              >
                <p className="text-xs text-base-content/60">{item.label}</p>

                <p className="mt-1 break-words text-sm font-semibold">
                  {item.value || "Unavailable"}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Change user role */}

        {isRoleChange && (
          <div className="mt-5 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-semibold">Assign new role</span>

              <select
                value={newRole}
                disabled={saving}
                onChange={(event) => onChangeRole(event.target.value)}
                className="select w-full rounded-xl"
              >
                <option value="buyer">Buyer</option>

                <option value="seller">Seller</option>

                <option value="admin">Administrator</option>
              </select>
            </label>

            {newRole === "seller" && newRole !== user?.role && (
              <div className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-700">
                The user must have a pending or approved seller application
                before receiving Seller permissions.
              </div>
            )}

            {newRole === "admin" && newRole !== user?.role && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                <div className="mb-2 flex items-center gap-2 font-bold">
                  <AlertTriangle size={17} />
                  Administrator privileges
                </div>
                This role grants access to sensitive marketplace management
                features. Assign it only to trusted users.
              </div>
            )}

            {user?.role === "admin" && newRole !== "admin" && (
              <div className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                The last active administrator cannot be demoted.
              </div>
            )}

            <p className="text-xs leading-6 text-base-content/60">
              Existing login sessions will be revoked after a successful role
              change. Accounts with existing commercial records may be
              restricted from changing roles.
            </p>
          </div>
        )}

        {/* Block and reactivate information */}

        {action === "status" && (
          <p className="mt-4 text-center text-xs leading-6 text-base-content/50">
            Account records and purchase history will be preserved.
          </p>
        )}

        {/* Dialog actions */}

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={onClose}
            className="btn btn-outline rounded-xl"
          >
            {isDetails ? "Close" : "Cancel"}
          </button>

          {!isDetails && (
            <button
              type="button"
              disabled={!canConfirm}
              onClick={onConfirm}
              className={`btn rounded-xl ${
                isRoleChange
                  ? "btn-primary"
                  : isBlocking
                    ? "btn-error"
                    : "btn-success"
              }`}
            >
              {saving && (
                <span className="loading loading-spinner loading-sm" />
              )}

              {isRoleChange
                ? "Confirm Role Change"
                : isBlocking
                  ? "Confirm Block"
                  : "Reactivate Account"}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
};

const AdminUsers = () => {
  const reduceMotion = useReducedMotion();

  const { data: session, isPending: sessionPending } = authClient.useSession();

  const account = session?.user;

  const administratorId =
    !sessionPending &&
    account?.role === "admin" &&
    account?.accountStatus === "active"
      ? account.id
      : null;

  const [draft, setDraft] = useState(initialFilters);

  const [query, setQuery] = useState({
    ...initialFilters,
    page: 1,
  });

  const [response, setResponse] = useState(null);

  const [reload, setReload] = useState(0);

  const [selection, setSelection] = useState(null);

  const [pending, setPending] = useState(null);

  const dialogRef = useRef(null);

  const mutationRef = useRef(null);

  const queryString = new URLSearchParams({
    search: query.search,
    role: query.role,
    status: query.status,
    page: String(query.page),
    pageSize: String(PAGE_SIZE),
  }).toString();

  const requestKey = `${administratorId}:${queryString}:${reload}`;

  const loading =
    sessionPending ||
    (Boolean(administratorId) && response?.key !== requestKey);

  const data = administratorId && !loading ? response?.data : null;

  const error = administratorId && !loading ? response?.error : "";

  const pagination = data?.pagination;

  const selectedUser =
    selection?.administratorId === administratorId ? selection?.user : null;

  const selectedAction = selectedUser ? selection.action : null;

  const selectedRole = selectedUser ? selection.newRole : "";

  const saving =
    Boolean(pending) && pending.administratorId === administratorId;

  // Load administrator user data.

  useEffect(() => {
    if (!administratorId) return;

    const controller = new AbortController();

    const loadUsers = async () => {
      try {
        const result = await apiFetch(`/api/admin/users?${queryString}`, {
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        if (
          result?.success !== true ||
          !Array.isArray(result.users) ||
          !result.statistics ||
          !result.pagination
        ) {
          throw new Error("Invalid user management response.");
        }

        setResponse({
          key: requestKey,

          data: result,

          error: "",
        });
      } catch (error) {
        if (controller.signal.aborted) return;

        setResponse({
          key: requestKey,

          data: null,

          error: error.message,
        });
      }
    };

    loadUsers();

    return () => controller.abort();
  }, [administratorId, queryString, requestKey]);

  // Cancel pending operations if the administrator changes.

  useEffect(() => {
    return () => {
      const operation = mutationRef.current;

      if (operation?.administratorId === administratorId) {
        operation.controller.abort();

        mutationRef.current = null;
      }
    };
  }, [administratorId]);

  // Open and close the native account management dialog.

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedUser && !dialog.open) {
      dialog.showModal();
    }

    if (!selectedUser && dialog.open) {
      dialog.close();
    }
  }, [selectedUser]);

  const handleFilters = (event) => {
    event.preventDefault();

    setQuery({
      search: draft.search.trim(),
      role: draft.role,
      status: draft.status,
      page: 1,
    });
  };

  const clearFilters = () => {
    setDraft(initialFilters);

    setQuery({
      ...initialFilters,
      page: 1,
    });
  };

  const refreshUsers = () => {
    setReload((previous) => previous + 1);
  };

  const changePage = (page) => {
    if (
      loading ||
      saving ||
      !pagination ||
      page < 1 ||
      page > pagination.totalPages
    ) {
      return;
    }

    setQuery((previous) => ({
      ...previous,
      page,
    }));
  };

  // Select an account management action.

  const requestUserAction = (user, action) => {
    if (!administratorId || !user?.id || mutationRef.current) {
      return;
    }

    if (!["details", "role", "status"].includes(action)) {
      return;
    }

    if (action !== "details") {
      if (
        user.id === administratorId ||
        !allowedRoles.includes(user.role) ||
        !["active", "blocked"].includes(user.accountStatus)
      ) {
        return;
      }
    }

    if (action === "role" && user.accountStatus !== "active") {
      return;
    }

    setSelection({
      administratorId,

      user,

      action,

      newRole: user.role,
    });
  };

  // Select a new user role.

  const changeSelectedRole = (role) => {
    if (!allowedRoles.includes(role)) {
      return;
    }

    setSelection((previous) => {
      if (
        !previous ||
        previous.administratorId !== administratorId ||
        previous.action !== "role"
      ) {
        return previous;
      }

      return {
        ...previous,

        newRole: role,
      };
    });
  };

  // Confirm account status or role change.

  const confirmUserChange = async () => {
    if (
      !selectedUser ||
      !administratorId ||
      selectedUser.id === administratorId ||
      mutationRef.current ||
      !allowedRoles.includes(selectedUser.role) ||
      !["active", "blocked"].includes(selectedUser.accountStatus) ||
      !["role", "status"].includes(selectedAction)
    ) {
      return;
    }

    const isRoleChange = selectedAction === "role";

    if (
      isRoleChange &&
      (!allowedRoles.includes(selectedRole) ||
        selectedRole === selectedUser.role ||
        selectedUser.accountStatus !== "active")
    ) {
      return;
    }

    const accountStatus =
      selectedUser.accountStatus === "active" ? "blocked" : "active";

    const body = isRoleChange
      ? {
          role: selectedRole,

          expectedRole: selectedUser.role,
        }
      : {
          accountStatus,
        };

    const controller = new AbortController();

    const operation = {
      administratorId,

      controller,
    };

    mutationRef.current = operation;

    setPending(operation);

    try {
      const result = await apiFetch(
        `/api/admin/users/${encodeURIComponent(selectedUser.id)}/${selectedAction}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(body),

          signal: controller.signal,
        },
      );

      if (controller.signal.aborted) return;

      const field = isRoleChange ? "role" : "accountStatus";

      const expectedValue = isRoleChange ? selectedRole : accountStatus;

      if (
        result?.success !== true ||
        result.user?.id !== selectedUser.id ||
        result.user?.[field] !== expectedValue
      ) {
        throw new Error("Unable to verify the account update.");
      }

      toast.success(result.message || "Account updated successfully.");

      setSelection(null);

      refreshUsers();
    } catch (error) {
      if (controller.signal.aborted) return;

      toast.error(error.message || "Unable to complete the account update.");

      setSelection(null);

      refreshUsers();
    } finally {
      if (mutationRef.current === operation) {
        mutationRef.current = null;
      }

      setPending((previous) => (previous === operation ? null : previous));
    }
  };

  // Loading administrator session.

  if (sessionPending) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <span
          role="status"
          aria-label="Loading administrator session"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  // Administrator access protection.

  if (!administratorId) {
    return (
      <div className="rounded-2xl border border-base-300 bg-base-100 px-6 py-12 text-center">
        <AlertTriangle size={36} className="mx-auto text-warning" />

        <h1 className="mt-4 text-xl font-bold">
          Administrator access required
        </h1>

        <p className="mt-2 text-sm text-base-content/60">
          This page is available only to active administrator accounts.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      {/* Page heading */}

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            All Users
          </h1>

          <p className="mt-2 text-sm text-base-content/60">
            Manage marketplace accounts, user roles and account activity.
          </p>
        </div>

        <button
          type="button"
          onClick={refreshUsers}
          disabled={loading || saving}
          className="btn btn-outline btn-primary rounded-xl"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </motion.div>

      {/* Statistics cards */}

      <AdminUserStatistics statistics={data?.statistics} />

      {/* Search and filters */}

      <motion.form
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleFilters}
        className="rounded-2xl border border-base-300 bg-base-100 p-4 sm:p-5"
      >
        <div className="mb-4 flex items-center gap-2">
          <SlidersHorizontal size={19} className="text-primary" />

          <h2 className="font-bold">Search and filters</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          <label className="space-y-2 2xl:col-span-2">
            <span className="text-sm font-semibold">Search users</span>

            <div className="relative">
              <Search
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
              />

              <input
                type="search"
                maxLength={100}
                value={draft.search}
                onChange={(event) =>
                  setDraft((previous) => ({
                    ...previous,
                    search: event.target.value,
                  }))
                }
                placeholder="Search by name or email..."
                className="input w-full rounded-xl pl-10"
              />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Role</span>

            <select
              value={draft.role}
              onChange={(event) =>
                setDraft((previous) => ({
                  ...previous,
                  role: event.target.value,
                }))
              }
              className="select w-full rounded-xl"
            >
              <option value="all">All roles</option>

              <option value="buyer">Buyers</option>

              <option value="seller">Sellers</option>

              <option value="admin">Administrators</option>
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Account status</span>

            <select
              value={draft.status}
              onChange={(event) =>
                setDraft((previous) => ({
                  ...previous,
                  status: event.target.value,
                }))
              }
              className="select w-full rounded-xl"
            >
              <option value="all">All statuses</option>

              <option value="active">Active</option>

              <option value="blocked">Blocked</option>

              <option value="inactive">All inactive</option>
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={clearFilters}
            disabled={saving}
            className="btn btn-ghost rounded-xl"
          >
            Clear filters
          </button>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary rounded-xl"
          >
            Apply filters
          </button>
        </div>
      </motion.form>

      {/* Loading, error and user listing */}

      {loading ? (
        <div className="flex min-h-64 items-center justify-center rounded-2xl border border-base-300 bg-base-100">
          <span
            role="status"
            aria-label="Loading marketplace users"
            className="loading loading-spinner loading-lg text-primary"
          />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 p-8 text-center">
          <AlertTriangle size={32} className="mx-auto text-error" />

          <p role="alert" className="mt-3 text-sm text-error">
            {error}
          </p>

          <button
            type="button"
            onClick={refreshUsers}
            className="btn btn-outline btn-primary mt-5"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm font-semibold text-base-content/60">
            {pagination?.total || 0} user(s) found
          </p>

          <AdminUserList
            users={data?.users || []}
            administratorId={administratorId}
            onViewDetails={(user) => requestUserAction(user, "details")}
            onChangeRole={(user) => requestUserAction(user, "role")}
            onChangeStatus={(user) => requestUserAction(user, "status")}
            saving={saving}
          />

          {/* Pagination */}

          {pagination?.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                disabled={saving || pagination.page <= 1}
                onClick={() => changePage(pagination.page - 1)}
                className="btn btn-outline btn-sm"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm font-medium">
                Page {pagination.page} of {pagination.totalPages}
              </span>

              <button
                type="button"
                disabled={saving || pagination.page >= pagination.totalPages}
                onClick={() => changePage(pagination.page + 1)}
                className="btn btn-outline btn-sm"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </>
      )}

      {/* Account management dialog */}

      <AdminUserDialog
        dialogRef={dialogRef}
        user={selectedUser}
        action={selectedAction}
        newRole={selectedRole}
        saving={saving}
        onChangeRole={changeSelectedRole}
        onConfirm={confirmUserChange}
        onClose={() => setSelection(null)}
      />
    </section>
  );
};

export default AdminUsers;
