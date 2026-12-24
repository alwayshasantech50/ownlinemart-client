import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle } from "lucide-react";

import Reveal from "@/components/animations/Reveal";

const benefits = [
  "Publish your own digital products",
  "Manage listings and sales in one dashboard",
  "Retain 90% of each successful sale before processing fees",
];

const SellerInvitation = () => {
  return (
    <section className="site-container pb-16 sm:pb-24">
      <Reveal>
        <div className="grid overflow-hidden rounded-[2rem] border border-violet-200 bg-violet-50 lg:grid-cols-2">
          <div className="relative min-h-65 sm:min-h-85 lg:min-h-110">
            <Image
              src="/images/seller-creator.png"
              alt="Illustration of a digital creator working on a design project in a creative studio"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
            <p className="text-sm font-semibold text-primary">
              For independent creators
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Your creativity deserves a marketplace.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Turn your templates, illustrations, designs and development skills
              into digital products that inspire others.
            </p>

            <ul className="mt-7 space-y-4">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-6"
                >
                  <CheckCircle
                    size={20}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-primary"
                  />

                  {benefit}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Link
                href="/become-a-seller"
                className="btn btn-primary min-h-12 gap-3 px-6"
              >
                Become a seller
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default SellerInvitation;
