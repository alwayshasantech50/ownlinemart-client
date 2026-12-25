"use client";

import Link from "next/link";

import { useEffect, useState } from "react";

import { LoaderCircle, RefreshCw, Store, CheckCircle } from "lucide-react";

import { motion, useReducedMotion } from "motion/react";

import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/api-fetch";

import ApplicationStatusBadge from "./ApplicationStatusBadge";
import SellerApplicationForm from "./SellerApplicationForm";

const ApplicationContent = ({ refetchSession }) => {
  const reduceMotion = useReducedMotion();

  const [record, setRecord] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    const loadApplication = async () => {
      try {
        const data = await apiFetch("/api/seller-applications/me");

        if (active) {
          setRecord(data);
          setError("");
        }
      } catch (requestError) {
        if (active) {
          setError(requestError.message || "Unable to load your application.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadApplication();

    return () => {
      active = false;
    };
  }, [attempt]);

  const handleRefresh = async () => {
    setLoading(true);
    setError("");
    setAttempt((previous) => previous + 1);

    try {
      await refetchSession();
    } catch {
      // Application status is independently
      // verified through the protected API.
    }
  };

  const handleSubmitted = (application) => {
    setRecord({
      role: "buyer",
      application,
    });
  };

  if (loading) {
    return (
      <div
        role="status"
        className="flex items-center justify-center gap-3 py-12"
      >
        <LoaderCircle
          size={23}
          className="animate-spin text-primary motion-reduce:animate-none"
        />
        Checking application status...
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" className="py-6">
        <p className="text-sm text-red-600">{error}</p>

        <button
          type="button"
          onClick={handleRefresh}
          className="btn btn-outline mt-5 rounded-xl"
        >
          Try again
        </button>
      </div>
    );
  }

  const application = record?.application;

  if (application?.status === "pending") {
    return (
      <div className="mt-7 rounded-3xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
        <ApplicationStatusBadge status="pending" />

        <h3 className="mt-4 text-xl font-extrabold">
          Your application is under review
        </h3>

        <p className="mt-3 text-sm leading-7 text-base-content/70">
          We have received your application for{" "}
          <strong>{application.storeName}</strong>. An administrator will review
          your information.
        </p>

        <button
          type="button"
          onClick={handleRefresh}
          className="btn btn-outline mt-6 rounded-xl"
        >
          <RefreshCw size={18} />
          Refresh status
        </button>
      </div>
    );
  }

  if (application?.status === "approved" && record.role === "seller") {
    return (
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-7 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8"
      >
        <CheckCircle size={42} className="text-emerald-700" />

        <h3 className="mt-5 text-2xl font-extrabold">
          Welcome to OwnlineMart Sellers!
        </h3>

        <p className="mt-3 text-sm leading-7 text-emerald-900">
          Your application for {application.storeName}
          has been approved. Your Seller dashboard is now available.
        </p>

        <Link
          href="/dashboard/seller"
          prefetch={false}
          className="btn btn-primary mt-6 rounded-xl"
        >
          <Store size={18} />
          Open Seller dashboard
        </Link>
      </motion.div>
    );
  }

  if (record?.role !== "buyer" || application?.status === "approved") {
    return (
      <p className="mt-6 rounded-xl bg-base-200 p-4 text-sm">
        Your seller permissions require attention. Please contact support.
      </p>
    );
  }

  return (
    <div>
      {application?.status === "rejected" && (
        <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-5">
          <ApplicationStatusBadge status="rejected" />

          <h3 className="mt-3 font-extrabold text-red-900">
            Your application needs revision
          </h3>

          <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-red-800">
            {application.rejectionReason}
          </p>

          <p className="mt-4 text-sm text-red-800">
            Update the information below and resubmit your application.
          </p>
        </div>
      )}

      <SellerApplicationForm
        application={application}
        onSubmitted={handleSubmitted}
      />
    </div>
  );
};

const SellerApplicationManager = () => {
  const {
    data: session,

    isPending,

    error,

    refetch,
  } = authClient.useSession();

  const user = session?.user;

  return (
    <section
      id="seller-application"
      className="scroll-mt-24 rounded-3xl border border-base-300 bg-base-100 p-6 sm:p-10"
    >
      <h2 className="text-2xl font-extrabold sm:text-3xl">
        Your seller application
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-base-content/65">
        Tell us about your store and the digital products you would like to
        publish.
      </p>

      {isPending ? (
        <p role="status" className="mt-8 flex items-center gap-3 text-sm">
          <LoaderCircle size={20} className="animate-spin text-primary" />
          Checking your account...
        </p>
      ) : error ? (
        <button
          type="button"
          onClick={() => refetch()}
          className="btn btn-outline mt-7 rounded-xl"
        >
          Retry account check
        </button>
      ) : !user ? (
        <div className="mt-7 rounded-2xl bg-base-200 p-6">
          <h3 className="font-extrabold">Join our creator marketplace</h3>

          <p className="mt-3 text-sm leading-7 text-base-content/65">
            Log in or create a Buyer account to submit your seller application.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/login?next=%2Fbecome-a-seller"
              className="btn btn-primary rounded-xl"
            >
              Login
            </Link>

            <Link
              href="/register?next=%2Fbecome-a-seller"
              className="btn btn-outline rounded-xl"
            >
              Create account
            </Link>
          </div>
        </div>
      ) : user.accountStatus !== "active" ? (
        <p className="mt-7 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          Your account is restricted. Please contact support.
        </p>
      ) : user.role === "admin" ? (
        <div className="mt-7 rounded-2xl bg-base-200 p-6">
          <p className="text-sm leading-7">
            Seller applications are submitted by Buyers. Administrators can
            review applications from their dashboard.
          </p>

          <Link
            href="/dashboard/admin/sellers"
            className="btn btn-primary mt-5 rounded-xl"
          >
            Review applications
          </Link>
        </div>
      ) : (
        <ApplicationContent key={user.id} refetchSession={refetch} />
      )}
    </section>
  );
};

export default SellerApplicationManager;
