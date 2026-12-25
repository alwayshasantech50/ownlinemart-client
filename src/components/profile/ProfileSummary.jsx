import { CalendarDays, Mail, ShieldCheck } from "lucide-react";

import UserAvatar from "@/components/auth/UserAvatar";

const formatDate = (value) => {
  if (!value) {
    return "Not available";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

const ProfileSummary = ({ user }) => {
  return (
    <aside className="overflow-hidden rounded-3xl border border-base-300 bg-base-100">
      <div className="relative h-28 overflow-hidden bg-[#21143f]">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-20 size-48 rounded-full bg-violet-500/40 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="absolute -bottom-20 left-0 size-40 rounded-full bg-fuchsia-400/20 blur-3xl"
        />
      </div>

      <div className="relative px-6 pb-7">
        <div className="-mt-12 flex justify-center">
          <div className="rounded-full border-4 border-white shadow-sm">
            <UserAvatar user={user} size={96} />
          </div>
        </div>

        <div className="mt-5 text-center">
          <h2 className="break-words text-xl font-extrabold">{user.name}</h2>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="badge badge-primary badge-soft capitalize">
              {user.role}
            </span>

            <span className="badge badge-success badge-soft capitalize">
              {user.accountStatus}
            </span>
          </div>

          {user.bio && (
            <p className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-base-content/65">
              {user.bio}
            </p>
          )}
        </div>

        <div className="mt-7 space-y-5 border-t border-base-300 pt-6">
          <div className="flex items-start gap-3">
            <Mail size={19} className="mt-0.5 shrink-0 text-primary" />

            <div className="min-w-0">
              <p className="text-xs font-semibold text-base-content/55">
                Email address
              </p>

              <p className="mt-1 break-all text-sm font-medium">{user.email}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <CalendarDays size={20} className="mt-0.5 shrink-0 text-primary" />

            <div>
              <p className="text-xs font-semibold text-base-content/55">
                Member since
              </p>

              <p className="mt-1 text-sm font-medium">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-primary" />

            <div>
              <p className="text-xs font-semibold text-base-content/55">
                Account status
              </p>

              <p className="mt-1 text-sm font-medium capitalize">
                {user.accountStatus}
              </p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileSummary;
