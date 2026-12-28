import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import Reveal from "@/components/animations/Reveal";
import HowItWorks from "@/components/home/HowItWorks";
import SellerHowItWorks from "@/components/home/SellerHowItWorks";

export const metadata = {
    title: "How It Works | OwnlineMart",
    description:
        "Discover how to buy, download and sell digital products on OwnlineMart.",
};

const HowItWorksPage = () => {
    return (
        <>
            {/* Page introduction */}

            <section className="site-container py-8 sm:py-12">
                <div className="relative overflow-hidden rounded-3xl bg-[#21143f] px-6 py-16 text-center text-white sm:px-12 sm:py-24">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-20 -top-24 size-96 rounded-full bg-violet-500/20 blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-24 -left-20 size-80 rounded-full bg-fuchsia-500/15 blur-3xl"
                    />

                    <Reveal className="relative mx-auto max-w-3xl">
                        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                            How OwnlineMart works.
                        </h1>

                        <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-violet-100 sm:text-base">
                            Whether you are looking for your next digital resource
                            or ready to share your own creations, OwnlineMart makes
                            buying and selling digital products simple.
                        </p>

                        <div className="mt-8 flex flex-wrap justify-center gap-3">
                            <Link
                                href="#for-buyers"
                                className="btn rounded-xl border-0 bg-white text-violet-900 hover:bg-violet-100"
                            >
                                How to Buy
                                <ArrowUpRight size={18} />
                            </Link>

                            <Link
                                href="#for-sellers"
                                className="btn btn-outline rounded-xl border-white/30 text-white hover:border-white hover:bg-white/10 hover:text-white"
                            >
                                How to Sell
                                <ArrowUpRight size={18} />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Buyer process */}

            <div id="for-buyers" className="scroll-mt-24">
                <HowItWorks dedicated />
            </div>

            {/* Seller process */}

            <div id="for-sellers" className="scroll-mt-24">
                <SellerHowItWorks />
            </div>

            {/* Final call to action */}

            <section className="site-container py-16 sm:py-24">
                <Reveal className="rounded-3xl border border-violet-200 bg-violet-50 px-6 py-12 text-center sm:px-12">
                    <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Ready to get started?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-600">
                        Find your next digital resource or start sharing your
                        creativity with the OwnlineMart community.
                    </p>

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <Link
                            href="/explore-products"
                            className="btn btn-primary rounded-xl"
                        >
                            Explore Products
                            <ArrowUpRight size={18} />
                        </Link>

                        <Link
                            href="/become-a-seller"
                            className="btn btn-outline btn-primary rounded-xl"
                        >
                            Become a Seller
                        </Link>
                    </div>
                </Reveal>
            </section>
        </>
    );
};

export default HowItWorksPage;