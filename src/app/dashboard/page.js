import { redirect } from "next/navigation";

import { getServerSession } from "@/lib/get-server-session";
import { getDashboardPath } from "@/lib/auth-navigation";

const DashboardPage = async () => {
    const user = await getServerSession();

    if (!user) {
        redirect("/login?next=%2Fdashboard");
    }

    const dashboardPath = getDashboardPath(user.role);

    if (
        !dashboardPath ||
        user.accountStatus !== "active"
    ) {
        redirect("/unauthorized");
    }

    redirect(dashboardPath);
};

export default DashboardPage;