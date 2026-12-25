"use client";

import { useEffect, useState } from "react";

import {
  ShieldCheck,
  ShieldAlert,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

const AccountAccessCheck = () => {
  const [attempt, setAttempt] = useState(0);

  const [result, setResult] = useState({
    loading: true,
    user: null,
    error: "",
  });

  useEffect(() => {
    let active = true;

    const verifyAccount = async () => {
      try {
        const data = await apiFetch("/api/me");

        if (active) {
          setResult({
            loading: false,
            user: data.user,
            error: "",
          });
        }
      } catch (error) {
        if (active) {
          setResult({
            loading: false,
            user: null,
            error: error.message || "Unable to verify your account.",
          });
        }
      }
    };

    verifyAccount();

    return () => {
      active = false;
    };
  }, [attempt]);

  const handleRetry = () => {
    setResult({
      loading: true,
      user: null,
      error: "",
    });

    setAttempt((previous) => previous + 1);
  };

  if (result.loading) {
    return (
      <div
        role="status"
        className="mt-8 flex items-center gap-3 rounded-2xl border border-base-300 bg-base-200 p-5"
      >
        <LoaderCircle
          size={22}
          className="animate-spin text-primary motion-reduce:animate-none"
        />

        <p className="text-sm font-medium">Verifying secure API access...</p>
      </div>
    );
  }

  if (result.error) {
    return (
      <div
        role="alert"
        className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5"
      >
        <div className="flex items-center gap-3 text-red-700">
          <ShieldAlert size={23} />

          <h2 className="font-bold">Account verification failed</h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-red-700">{result.error}</p>

        <button
          type="button"
          onClick={handleRetry}
          className="btn btn-sm mt-4 rounded-lg"
        >
          <RefreshCw size={16} />
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <ShieldCheck size={24} />
        </span>

        <div>
          <h2 className="font-bold text-emerald-900">
            Secure API access verified
          </h2>

          <p className="mt-1 text-sm leading-6 text-emerald-800">
            Your authentication token and account permissions have been verified
            by the server.
          </p>

          <p className="mt-3 text-xs font-semibold capitalize text-emerald-800">
            {result.user.role} · {result.user.accountStatus}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AccountAccessCheck;
