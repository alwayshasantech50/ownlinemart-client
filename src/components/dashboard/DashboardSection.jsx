import Link from "next/link";

import { ArrowLeft, Construction } from "lucide-react";

import { notFound } from "next/navigation";

import { dashboardNavigation } from "@/lib/dashboard-navigation";

import { requireDashboardUser } from "@/lib/require-dashboard-user";

const DashboardSection = async ({ role, section }) => {
  const path = `/dashboard/${role}/${section.join("/")}`;

  await requireDashboardUser(role, path);

  const links = dashboardNavigation[role];

  const currentSection = links.find((link) => link.href === path);

  if (!currentSection) {
    notFound();
  }

  return (
    <section>
      <h1 className="text-3xl font-extrabold tracking-tight">
        {currentSection.name}
      </h1>

      <p className="mt-3 text-sm leading-7 text-base-content/65">
        {currentSection.description}
      </p>

      <div className="mt-8 rounded-3xl border border-base-300 bg-base-100 px-6 py-14 text-center sm:py-20">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
          <Construction size={30} />
        </span>

        <h2 className="mt-6 text-xl font-extrabold">
          This section is being prepared
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-base-content/65">
          This feature will be connected to the marketplace database in an
          upcoming development stage.
        </p>

        <Link
          href={`/dashboard/${role}`}
          prefetch={false}
          className="btn btn-primary mt-7 rounded-xl"
        >
          <ArrowLeft size={18} />
          Back to overview
        </Link>
      </div>
    </section>
  );
};

export default DashboardSection;
