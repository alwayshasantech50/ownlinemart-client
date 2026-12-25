"use client";

import { useEffect, useRef, useState } from "react";

import { usePathname } from "next/navigation";
import { Menu, ChevronRight } from "lucide-react";

import { getActiveDashboardLink } from "@/lib/dashboard-navigation";

import DashboardSidebar from "./DashboardSidebar";
import DashboardUserMenu from "./DashboardUserMenu";

const DashboardShell = ({ children, user, role }) => {
  const pathname = usePathname();

  const drawerRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const currentLink = getActiveDashboardLink(role, pathname);

  const openMobileMenu = () => {
    if (drawerRef.current && !drawerRef.current.open) {
      drawerRef.current.showModal();
      setMenuOpen(true);
    }
  };

  const closeMobileMenu = () => {
    drawerRef.current?.close();
    setMenuOpen(false);
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event) => {
      if (event.matches && drawerRef.current?.open) {
        drawerRef.current.close();
      }
    };

    desktop.addEventListener("change", handleResize);

    return () => {
      desktop.removeEventListener("change", handleResize);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f7fc]">
      {/* Desktop sidebar */}
      <aside
        aria-label="Dashboard sidebar"
        className="fixed inset-y-0 left-0 z-40 hidden w-72 flex-col lg:flex"
      >
        <DashboardSidebar role={role} pathname={pathname} />
      </aside>

      {/* Mobile sidebar */}
      <dialog
        ref={drawerRef}
        id="mobile-dashboard-navigation"
        aria-label="Mobile dashboard navigation"
        onClose={() => setMenuOpen(false)}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(18rem,85vw)] max-w-none border-0 bg-[#21143f] p-0 backdrop:bg-black/50 lg:hidden"
      >
        <DashboardSidebar
          role={role}
          pathname={pathname}
          onClose={closeMobileMenu}
          onNavigate={closeMobileMenu}
        />
      </dialog>

      {/* Dashboard content */}
      <div className="min-w-0 lg:pl-72">
        <header className="sticky top-0 z-30 flex min-h-22 items-center justify-between gap-4 border-b border-base-300 bg-base-100 px-4 sm:px-7 xl:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Open dashboard navigation"
              aria-expanded={menuOpen}
              aria-controls="mobile-dashboard-navigation"
              className="cursor-pointer rounded-xl border border-base-300 p-2.5 hover:bg-base-200 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <p className="text-xs font-semibold capitalize text-base-content/55">
                {role} dashboard
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="hidden text-sm text-base-content/55 md:inline">
                  Dashboard
                </span>

                <ChevronRight
                  size={15}
                  className="hidden text-base-content/40 md:block"
                />

                <p className="truncate text-sm font-bold sm:text-base">
                  {currentLink?.name || "Overview"}
                </p>
              </div>
            </div>
          </div>

          <DashboardUserMenu user={user} role={role} />
        </header>

        <main id="dashboard-content" className="min-w-0 p-5 sm:p-8 xl:p-10">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
