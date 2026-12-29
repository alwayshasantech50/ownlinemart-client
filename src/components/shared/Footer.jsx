import Link from "next/link";

import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa6";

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

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/alwayshasantech50",
    icon: FaGithub,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/alwayshasan50",
    icon: FaFacebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/alwayshasan50",
    icon: FaInstagram,
  },
];

const Footer = () => {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="site-container py-14 lg:py-18">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand and contact information */}

          <div>
            <Logo light={true} />

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Discover digital products created by independent designers and
              developers. Find the resources you need to bring your next idea to
              life.
            </p>

            <div className="mt-5 space-y-3 text-sm text-slate-400">
              {/* Email address */}

              <a
                href="mailto:alwayshasan96@gmail.com"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Mail
                  size={17}
                  className="shrink-0 text-violet-400"
                  aria-hidden="true"
                />

                <span className="break-all">alwayshasan96@gmail.com</span>
              </a>

              {/* Mobile number */}

              <a
                href="tel:+8801860060415"
                className="flex items-center gap-3 transition-colors hover:text-white"
              >
                <Phone
                  size={17}
                  className="shrink-0 text-violet-400"
                  aria-hidden="true"
                />

                <span>+8801860060415</span>
              </a>

              {/* Location */}

              <div className="flex items-center gap-3">
                <MapPin
                  size={17}
                  className="shrink-0 text-violet-400"
                  aria-hidden="true"
                />

                <span>Shuhilpur, Brahmanbaria</span>
              </div>
            </div>
          </div>

          {/* Marketplace navigation */}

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

          {/* Company navigation */}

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

          {/* Social media links */}

          <div>
            <h2 className="font-semibold">Connect</h2>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
            >
              Contact us
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`OwnlineMart on ${social.name}`}
                    title={social.name}
                    className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 text-slate-300 transition-colors hover:bg-violet-600 hover:text-white"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright section */}

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} OwnlineMart. All rights reserved by
            Luminous.
          </p>

          <p>Discover. Create. Own.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
