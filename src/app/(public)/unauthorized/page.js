import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export const metadata = {
    title: "Access Denied",
};

const UnauthorizedPage = () => {
    return (
        <section className="site-container flex min-h-[65vh] items-center justify-center py-16">
            <div className="w-full max-w-lg rounded-3xl border border-base-300 bg-base-100 p-10 text-center">
                <span className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-red-50 text-red-600">
                    <ShieldAlert size={36} />
                </span>

                <h1 className="mt-7 text-3xl font-extrabold">
                    Access denied
                </h1>

                <p className="mt-4 leading-7 text-base-content/65">
                    Your account does not have permission to access
                    this page. Please return to the marketplace or
                    contact our support team.
                </p>

                <Link
                    href="/"
                    className="btn btn-primary mt-7 rounded-xl"
                >
                    <ArrowLeft size={18} />
                    Back to marketplace
                </Link>
            </div>
        </section>
    );
};

export default UnauthorizedPage;