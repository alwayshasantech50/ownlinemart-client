"use client";

import Link from "next/link";

import {
    TriangleAlert,
    RefreshCw,
    ArrowLeft,
} from "lucide-react";

const DashboardError = ({ reset }) => {
    return (
        <section className="flex min-h-[65vh] items-center justify-center bg-[#f8f7fc] px-5 py-12">
            <div className="w-full max-w-lg rounded-3xl border border-base-300 bg-base-100 p-8 text-center sm:p-12">
                <span className="mx-auto flex size-18 items-center justify-center rounded-3xl bg-amber-100 text-amber-700">
                    <TriangleAlert size={34} />
                </span>

                <h1 className="mt-7 text-2xl font-extrabold">
                    Unable to load your dashboard
                </h1>

                <p className="mt-4 text-sm leading-7 text-base-content/65">
                    Something went wrong while preparing
                    your workspace. Please try again in
                    a moment.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={() => reset()}
                        className="btn btn-primary rounded-xl"
                    >
                        <RefreshCw size={18} />

                        Try again
                    </button>

                    <Link
                        href="/"
                        className="btn btn-outline rounded-xl"
                    >
                        <ArrowLeft size={18} />

                        Marketplace
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default DashboardError;