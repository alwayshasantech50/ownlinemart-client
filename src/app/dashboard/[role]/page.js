import Link from "next/link";
import { redirect, notFound } from "next/navigation";
import { LayoutDashboard, ArrowLeft } from "lucide-react";

import Logo from "@/components/shared/Logo";
import LogoutButton from "@/components/auth/LogoutButton";

import AccountAccessCheck from "@/components/auth/AccountAccessCheck";
import { getServerSession } from "@/lib/get-server-session";
import { dashboardRoles } from "@/lib/auth-navigation";

const DashboardRolePage = async ({ params }) => {
    const { role } = await params;

    if (!dashboardRoles.includes(role)) {
        notFound();
    }

    const user = await getServerSession();

    if (!user) {
        redirect(
            `/login?next=${encodeURIComponent(`/dashboard/${role}`)}`
        );
    }

    if (
        user.role !== role ||
        user.accountStatus !== "active"
    ) {
        redirect("/unauthorized");
    }

    return (
        <div className="min-h-screen bg-base-200">
            <header className="border-b border-base-300 bg-base-100">
                <div className="site-container flex items-center justify-between gap-4 py-5">
                    <Logo />

                    <LogoutButton className="border border-base-300 hover:bg-base-200" />
                </div>
            </header>

            <main className="site-container py-16">
                <div className="rounded-3xl border border-base-300 bg-base-100 p-8 sm:p-12">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <LayoutDashboard size={28} />
                    </span>

                    <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">
                        {role} workspace
                    </p>

                    <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                        Welcome, {user.name}.
                    </h1>

                    <p className="mt-3 text-sm text-base-content/60">
                        {user.email}
                    </p>

                    <p className="mt-6 max-w-xl leading-7 text-base-content/70">
                        Your account is authenticated. Your role-specific
                        dashboard features will be available once we build
                        your marketplace workspace.
                    </p>

                    <AccountAccessCheck />

                    <Link
                        href="/"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary"
                    >
                        <ArrowLeft size={18} />
                        Back to marketplace
                    </Link>
                </div>
            </main>
        </div>
    );
};

export default DashboardRolePage;