import { requireDashboardUser } from "@/lib/require-dashboard-user";

import ProfileManager from "./ProfileManager";

const RoleProfilePage = async ({ role }) => {
  await requireDashboardUser(role, `/dashboard/${role}/profile`);

  return <ProfileManager role={role} />;
};

export default RoleProfilePage;
