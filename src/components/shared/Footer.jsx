import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Logo from "./Logo";

const marketplaceLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Explore Products",
    href: "/explore-products",
  },
  {
    name: "Become a Seller",
    href: "/become-a-seller",
  },
];

const companyLinks = [
  {
    name: "About Us",
    href: "/about",
  },
  {
    name: "Contact",
    href: "/contact",
  },
  {
    name: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    name: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="site-container py-14 lg:py-18">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo light={true} />

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Discover digital products created by independent designers and
              developers. Find the resources you need to bring your next idea to
              life.
            </p>
          </div>

          <div>
            <h2 className="font-semibold">Marketplace</h2>

            <ul className="mt-5 space-y-3">
              {marketplaceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Company</h2>

            <ul className="mt-5 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-semibold">Connect</h2>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              Contact us
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <div className="mt-6">
              <a
                href="https://github.com/alwayshasantech50"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="OwnlineMart on GitHub"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 text-slate-300 transition-colors hover:bg-violet-600 hover:text-white"
              >
                <FaGithub size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} OwnlineMart. All rights reserved by Luminous.</p>

          <p>Discover. Create. Own.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
