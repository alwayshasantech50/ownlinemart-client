"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Menu, X, ShoppingCart } from "lucide-react";

import AuthActions from "@/components/auth/AuthActions";
import Logo from "./Logo";

const navigation = [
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
  {
    name: "Why Choose Us",
    href: "/why-choose-us",
  },
  {
    name: "How It Works",
    href: "/how-it-works",
  },
];
const Navbar = () => {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-white/95 backdrop-blur-md">
      <div className="site-container flex min-h-20 items-center justify-between gap-5">
        <Logo />

        {/* Desktop navigation */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 lg:flex xl:gap-8"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`whitespace-nowrap text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "text-primary"
                  : "text-slate-600 hover:text-primary"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop cart and authentication links */}

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/cart"
            aria-label="Shopping cart"
            aria-current={isActive("/cart") ? "page" : undefined}
            className={`btn btn-ghost btn-sm gap-2 ${
              isActive("/cart")
                ? "text-primary"
                : "text-slate-600 hover:text-primary"
            }`}
          >
            <ShoppingCart size={20} />
            Cart
          </Link>

          <AuthActions />
        </div>

        {/* Mobile cart and menu button */}

        <div className="flex items-center gap-1 lg:hidden">
          <Link
            href="/cart"
            aria-label="Shopping cart"
            aria-current={isActive("/cart") ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
            className={`btn btn-ghost btn-square ${
              isActive("/cart")
                ? "text-primary"
                : "text-slate-600 hover:text-primary"
            }`}
          >
            <ShoppingCart size={23} />
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-ghost btn-square"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}

      <div
        id="mobile-navigation"
        className={
          menuOpen ? "border-t border-base-300 bg-white lg:hidden" : "hidden"
        }
      >
        <nav
          aria-label="Mobile navigation"
          className="site-container space-y-2 py-5"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                isActive(item.href)
                  ? "bg-violet-50 text-primary"
                  : "text-slate-600 hover:bg-base-200"
              }`}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile shopping cart link */}

          <Link
            href="/cart"
            onClick={() => setMenuOpen(false)}
            aria-current={isActive("/cart") ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold ${
              isActive("/cart")
                ? "bg-violet-50 text-primary"
                : "text-slate-600 hover:bg-base-200"
            }`}
          >
            <ShoppingCart size={19} />
            Shopping Cart
          </Link>

          {/* Mobile authentication links */}

          <div className="grid grid-cols-2 gap-3 border-t border-base-300 pt-5">
            <AuthActions mobile onNavigate={() => setMenuOpen(false)} />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
