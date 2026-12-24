import Link from "next/link";
import {
    ArrowLeft,
    PackageSearch,
} from "lucide-react";

import Logo from "@/components/shared/Logo";

const NotFound = () => {
    return (
        <main className="flex min-h-screen items-center justify-center bg-base-200 px-5 py-16">
            <div className="w-full max-w-xl rounded-[2rem] border border-base-300 bg-white p-8 text-center shadow-sm sm:p-12">

                <Logo />

                <div className="mx-auto mt-10 flex size-20 items-center justify-center rounded-3xl bg-violet-100 text-primary">
                    <PackageSearch
                        size={40}
                        aria-hidden="true"
                    />
                </div>

                <p className="mt-6 text-7xl font-extrabold tracking-tight text-primary">
                    404
                </p>

                <h1 className="mt-4 text-2xl font-bold sm:text-3xl">
                    Page not found
                </h1>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-600">
                    The page you are looking for may have
                    been moved, deleted, or does not exist.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="btn btn-primary gap-2"
                    >
                        <ArrowLeft
                            size={18}
                            aria-hidden="true"
                        />
                        Back to home
                    </Link>

                    <Link
                        href="/explore-products"
                        className="btn btn-outline"
                    >
                        Explore products
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default NotFound;