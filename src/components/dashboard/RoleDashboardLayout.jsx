import DashboardShell from "./DashboardShell";

import { requireDashboardUser } from "@/lib/require-dashboard-user";

const RoleDashboardLayout = async ({ children, role }) => {
  const user = await requireDashboardUser(role);

  const account = {
    name: user.name,
    email: user.email,
    image: user.image || "",
    role: user.role,
  };

  return (
    <DashboardShell user={account} role={role}>
      {children}
    </DashboardShell>
  );
};

export default RoleDashboardLayout;
