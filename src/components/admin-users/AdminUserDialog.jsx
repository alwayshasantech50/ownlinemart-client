"use client";

import { Eye, Ban, UserCheck, ShieldCheck, AlertTriangle } from "lucide-react";

const roleOptions = [
  {
    value: "buyer",
    label: "Buyer",
  },
  {
    value: "seller",
    label: "Seller",
  },
  {
    value: "admin",
    label: "Administrator",
  },
];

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

const DetailField = ({ label, value }) => (
  <div className="rounded-xl bg-base-200/60 p-3">
    <p className="text-xs font-medium text-base-content/50">{label}</p>

    <p className="mt-1 break-words text-sm font-semibold">
      {value || "Unavailable"}
    </p>
  </div>
);

const AdminUserDialog = ({
  dialogRef,
  user,
  action,
  newRole,
  onRoleChange,
  onClose,
  onConfirm,
  saving,
}) => {
  const isDetails = action === "details";

  const isRoleChange = action === "role";

  const isBlocking = action === "status" && user?.accountStatus === "active";

  const Icon = isDetails
    ? Eye
    : isRoleChange
      ? ShieldCheck
      : isBlocking
        ? Ban
        : UserCheck;

  const title = isDetails
    ? "User details"
    : isRoleChange
      ? "Change user role"
      : isBlocking
        ? "Block user account?"
        : "Reactivate user account?";

  const description = isDetails
    ? "View the registered account information."
    : isRoleChange
      ? "Update this user's marketplace permissions."
      : isBlocking
        ? "This user will be signed out and restricted from protected marketplace features."
        : "This user will regain access and can sign in again.";

  const iconColor = isBlocking
    ? "bg-red-100 text-red-600"
    : isDetails || isRoleChange
      ? "bg-violet-100 text-primary"
      : "bg-emerald-100 text-emerald-600";

  const validRole = roleOptions.some((role) => role.value === newRole);

  const canConfirm =
    Boolean(user) &&
    !saving &&
    (action === "status" ||
      (isRoleChange && validRole && newRole !== user?.role));

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="admin-user-dialog-title"
      aria-describedby="admin-user-dialog-description"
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
          className={`mx-auto flex size-16 items-center justify-center rounded-full ${iconColor}`}
        >
          <Icon size={30} aria-hidden="true" />
        </div>

        <h2
          id="admin-user-dialog-title"
          className="mt-5 text-center text-xl font-extrabold"
        >
          {title}
        </h2>

        <p
          id="admin-user-dialog-description"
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

            <span className="badge badge-outline mt-3 capitalize">
              {user.role}
            </span>
          </div>
        )}

        {/* View Details */}

        {isDetails && user && (
          <div className="mt-5 space-y-3">
            <DetailField label="User ID" value={user.id} />

            <div className="grid grid-cols-2 gap-3">
              <DetailField label="Account role" value={user.role} />

              <DetailField label="Account status" value={user.accountStatus} />

              <DetailField
                label="Email verification"
                value={user.emailVerified ? "Verified" : "Not verified"}
              />

              <DetailField
                label="Registration date"
                value={formatDate(user.createdAt)}
              />
            </div>

            <DetailField
              label="Last updated"
              value={formatDate(user.updatedAt)}
            />
          </div>
        )}

        {/* Role selection */}

        {isRoleChange && user && (
          <div className="mt-5 space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-bold">Assign new role</span>

              <select
                value={newRole}
                onChange={(event) => onRoleChange(event.target.value)}
                disabled={saving}
                className="select w-full rounded-xl"
              >
                {roleOptions.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                    {role.value === user.role ? " (Current role)" : ""}
                  </option>
                ))}
              </select>
            </label>

            {newRole === "admin" && user.role !== "admin" && (
              <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-amber-800">
                <AlertTriangle size={20} className="shrink-0" />

                <p className="text-sm leading-6">
                  Administrators receive sensitive platform management
                  permissions. Grant this role only to trusted users.
                </p>
              </div>
            )}

            {newRole === "seller" && user.role !== "seller" && (
              <div className="rounded-xl bg-violet-50 p-4 text-sm leading-6 text-violet-800">
                A pending or approved seller application is required before
                granting Seller access.
              </div>
            )}

            <p className="text-xs leading-6 text-base-content/60">
              The server will validate this role change and revoke existing
              login sessions if the update is successful.
            </p>
          </div>
        )}

        {!isDetails && (
          <p className="mt-4 text-center text-xs text-base-content/50">
            Existing marketplace records will be preserved.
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
                ? "Confirm role change"
                : isBlocking
                  ? "Confirm block"
                  : "Reactivate account"}
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
};

export default AdminUserDialog;
