"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { motion, useReducedMotion } from "motion/react";

import { ShieldAlert, RefreshCw } from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";
import { authClient } from "@/lib/auth-client";

import ProfileSummary from "./ProfileSummary";
import ProfileForm from "./ProfileForm";

const ProfileManager = ({ role }) => {
  const router = useRouter();

  const reduceMotion = useReducedMotion();

  const { refetch } = authClient.useSession();

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const data = await apiFetch("/api/profile");

        if (active) {
          setUser(data.user);
          setError(null);
        }
      } catch (requestError) {
        if (active) {
          setError(requestError);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [attempt]);

  const handleRetry = () => {
    setLoading(true);

    setError(null);

    setAttempt((previous) => previous + 1);
  };

  const handleSaved = async (updatedUser) => {
    setUser(updatedUser);

    try {
      await refetch();
    } catch {
      // The saved profile remains valid even if
      // refreshing the client session fails.
    } finally {
      router.refresh();
    }
  };

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          My profile
        </h1>

        <p className="mt-3 text-sm leading-7 text-base-content/65">
          Manage your personal information and OwnlineMart account.
        </p>
      </div>

      {loading ? (
        <div
          role="status"
          aria-label="Loading profile"
          className="grid items-start gap-6 xl:grid-cols-[300px_minmax(0,1fr)]"
        >
          <div className="rounded-3xl border border-base-300 bg-base-100 p-8">
            <div className="skeleton mx-auto size-24 rounded-full motion-reduce:animate-none" />

            <div className="skeleton mx-auto mt-6 h-6 w-40 motion-reduce:animate-none" />

            <div className="skeleton mt-8 h-4 w-full motion-reduce:animate-none" />

            <div className="skeleton mt-5 h-4 w-4/5 motion-reduce:animate-none" />
          </div>

          <div className="rounded-3xl border border-base-300 bg-base-100 p-8">
            <div className="skeleton h-7 w-52 motion-reduce:animate-none" />

            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="skeleton mt-6 h-12 w-full rounded-xl motion-reduce:animate-none"
              />
            ))}
          </div>
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-3xl border border-base-300 bg-base-100 p-8 text-center"
        >
          <ShieldAlert size={42} className="mx-auto text-red-600" />

          <h2 className="mt-5 text-xl font-extrabold">
            Unable to load your profile
          </h2>

          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-base-content/65">
            {error.message || "Please try again in a moment."}
          </p>

          {error.status === 401 ? (
            <Link
              href={`/login?next=${encodeURIComponent(
                `/dashboard/${role}/profile`,
              )}`}
              className="btn btn-primary mt-6 rounded-xl"
            >
              Log in again
            </Link>
          ) : error.status === 403 ? (
            <Link
              href="/unauthorized"
              className="btn btn-primary mt-6 rounded-xl"
            >
              Account access
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleRetry}
              className="btn btn-primary mt-6 rounded-xl"
            >
              <RefreshCw size={18} />
              Try again
            </button>
          )}
        </div>
      ) : user ? (
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 14,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
          className="grid items-start gap-6 xl:grid-cols-[300px_minmax(0,1fr)]"
        >
          <ProfileSummary user={user} />

          <ProfileForm user={user} onSaved={handleSaved} />
        </motion.div>
      ) : null}
    </section>
  );
};

export default ProfileManager;
