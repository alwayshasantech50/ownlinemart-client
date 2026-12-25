"use client";

import { useEffect, useState } from "react";

import {
  Search,
  RefreshCw,
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
  Store,
} from "lucide-react";

import { apiFetch } from "@/lib/api-fetch";

import ApplicationStatusBadge from "./ApplicationStatusBadge";
import ReviewApplicationDialog from "./ReviewApplicationDialog";

const formatDate = (value) => {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",

    month: "short",

    year: "numeric",
  }).format(new Date(value));
};

const AdminSellerApplications = () => {
  const [searchInput, setSearchInput] = useState("");

  const [filters, setFilters] = useState({
    status: "pending",

    search: "",

    page: 1,
  });

  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [selected, setSelected] = useState(null);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    const loadApplications = async () => {
      try {
        const params = new URLSearchParams({
          status: filters.status,

          search: filters.search,

          page: String(filters.page),
        });

        const data = await apiFetch(
          `/api/seller-applications/admin?${params.toString()}`,
        );

        if (active) {
          setResult(data);
          setError("");
        }
      } catch (requestError) {
        if (active) {
          setError(
            requestError.message || "Unable to load seller applications.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadApplications();

    return () => {
      active = false;
    };
  }, [filters, attempt]);

  const updateFilters = (changes) => {
    setLoading(true);
    setError("");

    setFilters((previous) => ({
      ...previous,

      ...changes,
    }));
  };

  const handleSearch = (event) => {
    event.preventDefault();

    updateFilters({
      search: searchInput.trim(),

      page: 1,
    });
  };

  const handleRefresh = () => {
    setLoading(true);
    setError("");

    setAttempt((previous) => previous + 1);
  };

  const handleReviewed = () => {
    setSelected(null);

    handleRefresh();
  };

  const applications = result?.applications || [];

  const pagination = result?.pagination;

  return (
    <section>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Seller applications
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-base-content/65">
            Review creator applications and manage access to marketplace selling
            features.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="btn btn-outline shrink-0 rounded-xl"
        >
          <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-base-300 bg-base-100">
        <div className="flex flex-col gap-4 border-b border-base-300 p-5 lg:flex-row lg:items-end lg:justify-between">
          <form
            onSubmit={handleSearch}
            className="flex w-full gap-2 lg:max-w-md"
          >
            <input
              aria-label="Search seller applications"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              maxLength={80}
              placeholder="Search store, name or email..."
              className="input h-11 min-w-0 flex-1 rounded-xl"
            />

            <button
              type="submit"
              aria-label="Search applications"
              className="btn btn-primary rounded-xl"
            >
              <Search size={19} />
            </button>
          </form>

          <select
            aria-label="Filter application status"
            value={filters.status}
            onChange={(event) =>
              updateFilters({
                status: event.target.value,

                page: 1,
              })
            }
            className="select h-11 w-full rounded-xl lg:w-48"
          >
            <option value="all">All applications</option>

            <option value="pending">Pending</option>

            <option value="approved">Approved</option>

            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <div
            role="status"
            className="flex flex-col items-center gap-4 px-6 py-16"
          >
            <LoaderCircle
              size={28}
              className="animate-spin text-primary motion-reduce:animate-none"
            />

            <p className="text-sm text-base-content/60">
              Loading seller applications...
            </p>
          </div>
        ) : error ? (
          <div role="alert" className="p-10 text-center">
            <p className="text-sm text-red-600">{error}</p>

            <button
              type="button"
              onClick={handleRefresh}
              className="btn btn-primary mt-5 rounded-xl"
            >
              Try again
            </button>
          </div>
        ) : applications.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Store size={42} className="mx-auto text-primary" />

            <h2 className="mt-5 text-xl font-extrabold">
              No applications found
            </h2>

            <p className="mt-3 text-sm text-base-content/65">
              Try another search or status filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Applicant</th>

                  <th>Store</th>

                  <th>Status</th>

                  <th>Submitted</th>

                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {applications.map((application) => (
                  <tr key={application.id} className="hover:bg-base-200/60">
                    <td>
                      <p className="font-bold">{application.applicantName}</p>

                      <p className="mt-1 text-xs text-base-content/55">
                        {application.applicantEmail}
                      </p>
                    </td>

                    <td>
                      <p className="max-w-48 break-words font-semibold">
                        {application.storeName}
                      </p>

                      <p className="mt-1 max-w-48 truncate text-xs text-base-content/55">
                        {application.assetFocus}
                      </p>
                    </td>

                    <td>
                      <ApplicationStatusBadge status={application.status} />
                    </td>

                    <td className="whitespace-nowrap text-sm">
                      {formatDate(application.submittedAt)}
                    </td>

                    <td>
                      <button
                        type="button"
                        onClick={() => setSelected(application)}
                        className="btn btn-sm btn-outline rounded-lg"
                      >
                        {application.status === "pending"
                          ? "Review"
                          : "View details"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && !error && pagination && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-300 p-5">
            <p className="text-sm text-base-content/60">
              {pagination.total} applications
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous page"
                onClick={() =>
                  updateFilters({
                    page: pagination.page - 1,
                  })
                }
                disabled={pagination.page <= 1}
                className="btn btn-sm btn-outline rounded-lg"
              >
                <ChevronLeft size={17} />
              </button>

              <p className="text-sm font-semibold">
                {pagination.page} / {pagination.totalPages}
              </p>

              <button
                type="button"
                aria-label="Next page"
                onClick={() =>
                  updateFilters({
                    page: pagination.page + 1,
                  })
                }
                disabled={pagination.page >= pagination.totalPages}
                className="btn btn-sm btn-outline rounded-lg"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </div>

      {selected && (
        <ReviewApplicationDialog
          key={selected.id}
          application={selected}
          onClose={() => setSelected(null)}
          onReviewed={handleReviewed}
        />
      )}
    </section>
  );
};

export default AdminSellerApplications;
