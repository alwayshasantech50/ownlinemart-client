"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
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
          className="hidden items-center gap-8 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`text-sm font-semibold transition-colors ${
                isActive(item.href)
                  ? "text-primary"
                  : "text-slate-600 hover:text-primary"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop authentication links */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="btn btn-ghost">
            Login
          </Link>

          <Link href="/register" className="btn btn-primary gap-2 px-5">
            Register
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="btn btn-ghost btn-square lg:hidden"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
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

          <div className="grid grid-cols-2 gap-3 border-t border-base-300 pt-5">
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="btn btn-outline"
            >
              Login
            </Link>

            <Link
              href="/register"
              onClick={() => setMenuOpen(false)}
              className="btn btn-primary"
            >
              Register
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
