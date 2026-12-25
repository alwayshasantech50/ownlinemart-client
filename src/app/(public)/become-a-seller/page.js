import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    Wallet,
    CloudDownload,
    ChartColumn,
} from "lucide-react";

import SellerApplicationManager from "@/components/seller-applications/SellerApplicationManager";

export const metadata = {
    title: "Become a Seller",
    description:
        "Join OwnlineMart, publish your digital products and grow your creative business.",
};

const benefits = [
    {
        icon: Wallet,

        title: "Keep 90% of each sale",

        description:
            "Earn 90% of the verified price of your digital products, with a transparent 10% platform commission.",
    },
    {
        icon: CloudDownload,

        title: "Digital product delivery",

        description:
            "Publish downloadable resources and provide secure access to verified customers.",
    },
    {
        icon: ChartColumn,

        title: "Your creator workspace",

        description:
            "Manage product listings, customer reviews, sales and estimated earnings from your own dashboard.",
    },
];

const BecomeSellerPage = () => {
    return (
        <main className="site-container py-12 sm:py-16 lg:py-20">
            <section className="grid items-stretch overflow-hidden rounded-3xl bg-[#21143f] lg:grid-cols-2">
                <div className="flex flex-col justify-center p-8 text-white sm:p-12">
                    <p className="text-xs font-bold uppercase tracking-widest text-violet-300">
                        OwnlineMart for creators
                    </p>

                    <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                        Turn your creativity into opportunity.
                    </h1>

                    <p className="mt-5 max-w-lg leading-8 text-violet-100">
                        Bring your templates, graphics, code,
                        UI kits and digital resources to a
                        marketplace built for independent creators.
                    </p>

                    <div className="mt-8">
                        <Link
                            href="#seller-application"
                            className="btn rounded-xl border-0 bg-white px-6 font-bold text-violet-900 hover:bg-violet-100"
                        >
                            Start your application

                            <ArrowUpRight size={19} />
                        </Link>
                    </div>
                </div>

                <div className="relative min-h-72 overflow-hidden sm:min-h-96">
                    <Image
                        src="/images/seller-creator.png"
                        alt="Independent creator working on digital designs"
                        fill
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
            </section>

            <section className="mt-10 grid gap-5 md:grid-cols-3">
                {benefits.map((benefit) => {
                    const Icon = benefit.icon;

                    return (
                        <article
                            key={benefit.title}
                            className="rounded-3xl border border-base-300 bg-base-100 p-6"
                        >
                            <span className="flex size-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
                                <Icon size={24} />
                            </span>

                            <h2 className="mt-5 text-lg font-extrabold">
                                {benefit.title}
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-base-content/65">
                                {benefit.description}
                            </p>
                        </article>
                    );
                })}
            </section>

            <div className="mx-auto mt-12 max-w-4xl">
                <SellerApplicationManager />
            </div>
        </main>
    );
};

export default BecomeSellerPage;