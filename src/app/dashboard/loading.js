const DashboardLoading = () => {
    return (
        <div
            role="status"
            aria-label="Loading dashboard"
            className="min-h-[65vh] bg-[#f8f7fc] p-5 sm:p-8"
        >
            <div className="rounded-3xl border border-base-300 bg-base-100 p-8">
                <div className="skeleton h-5 w-32 motion-reduce:animate-none" />

                <div className="skeleton mt-5 h-10 w-full max-w-sm motion-reduce:animate-none" />

                <div className="skeleton mt-4 h-5 w-full max-w-xl motion-reduce:animate-none" />

                <div className="skeleton mt-4 h-5 w-full max-w-md motion-reduce:animate-none" />
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map(
                    (_, index) => (
                        <div
                            key={index}
                            className="rounded-3xl border border-base-300 bg-base-100 p-6"
                        >
                            <div className="skeleton size-13 rounded-2xl motion-reduce:animate-none" />

                            <div className="skeleton mt-6 h-5 w-3/5 motion-reduce:animate-none" />

                            <div className="skeleton mt-4 h-4 w-full motion-reduce:animate-none" />

                            <div className="skeleton mt-3 h-4 w-4/5 motion-reduce:animate-none" />
                        </div>
                    )
                )}
            </div>

            <p className="mt-6 text-center text-sm text-base-content/60">
                Loading your workspace...
            </p>
        </div>
    );
};

export default DashboardLoading;