import Link from "next/link";

import {
    ShieldCheck,
    Download,
    BadgeCheck,
    Star,
    Store,
    Wallet,
    ArrowUpRight,
    ShoppingBag,
} from "lucide-react";

export const metadata = {
    title: "Why Choose Us | OwnlineMart",

    description:
        "Discover why OwnlineMart is a digital marketplace for buyers and independent creators.",
};

const features = [
    {
        title: "Secure Checkout",
        description:
            "Purchase digital products with a checkout system that verifies payment transactions before granting access.",

        icon: ShieldCheck,

        color: "bg-violet-100 text-violet-700",
    },

    {
        title: "Protected Downloads",
        description:
            "Access your purchased digital files through private, time-limited download links generated for your account.",

        icon: Download,

        color: "bg-emerald-100 text-emerald-700",
    },

    {
        title: "Reviewed Products",
        description:
            "Explore digital products that go through an administrative approval process before appearing in the marketplace.",

        icon: BadgeCheck,

        color: "bg-blue-100 text-blue-700",
    },

    {
        title: "Verified Reviews",
        description:
            "Make informed decisions with ratings and reviews submitted by buyers who have purchased the products.",

        icon: Star,

        color: "bg-amber-100 text-amber-700",
    },

    {
        title: "Creator Marketplace",
        description:
            "Support independent creators and discover website templates, e-books, source code, graphics and other digital resources.",

        icon: Store,

        color: "bg-rose-100 text-rose-700",
    },

    {
        title: "Transparent Pricing",
        description:
            "Review product prices and discounts before checkout, while sellers can track their sales, commissions and earnings.",

        icon: Wallet,

        color: "bg-teal-100 text-teal-700",
    },
];

const WhyChooseUsPage = () => {
    return (
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <section className="relative overflow-hidden rounded-3xl bg-[#21143f] px-6 py-16 text-center text-white sm:px-12 sm:py-20">

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-violet-500/20 blur-3xl"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -left-16 size-64 rounded-full bg-fuchsia-500/10 blur-3xl"
                />

                <div className="relative mx-auto max-w-3xl">
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                        Why Choose OwnlineMart?
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-violet-100 sm:text-base">
                        Discover digital resources, purchase with
                        confidence and connect with independent
                        creators in one marketplace.
                    </p>

                    <Link
                        href="/explore-products"
                        className="btn mt-7 rounded-xl border-0 bg-white font-bold text-violet-900 hover:bg-violet-100"
                    >
                        Explore Products

                        <ArrowUpRight size={18} />
                    </Link>
                </div>
            </section>

            <section className="mt-14">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.title}
                                className="group rounded-2xl border border-base-300 bg-base-100 p-7 transition-all duration-300 hover:border-primary/30 hover:shadow-lg motion-safe:hover:-translate-y-2 motion-reduce:transition-none"
                            >
                                <div
                                    className={`flex size-14 items-center justify-center rounded-2xl ${feature.color}`}
                                >
                                    <Icon size={27} />
                                </div>

                                <h2 className="mt-5 text-xl font-extrabold">
                                    {feature.title}
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-base-content/65">
                                    {feature.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="mt-14 rounded-3xl border border-primary/10 bg-primary/5 px-6 py-12 text-center">
                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <ShoppingBag size={30} />
                </div>

                <h2 className="mt-5 text-2xl font-extrabold sm:text-3xl">
                    Find Resources for Your Next Project
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-base-content/65">
                    Explore digital products from independent
                    creators and find the right tools for your
                    creative journey.
                </p>

                <Link
                    href="/explore-products"
                    className="btn btn-primary mt-6 rounded-xl"
                >
                    Browse Marketplace

                    <ArrowUpRight size={18} />
                </Link>
            </section>
        </div>
    );
};

export default WhyChooseUsPage;