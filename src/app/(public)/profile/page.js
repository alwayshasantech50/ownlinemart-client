import { redirect } from "next/navigation";

import { getServerSession } from "@/lib/get-server-session";

import { getDashboardPath } from "@/lib/auth-navigation";

const ProfilePage = async () => {
    const user = await getServerSession();

    if (!user) {
        redirect("/login?next=%2Fprofile");
    }

    const dashboardPath = getDashboardPath(
        user.role
    );

    if (
        !dashboardPath ||
        user.accountStatus !== "active"
    ) {
        redirect("/unauthorized");
    }

    redirect(`${dashboardPath}/profile`);
};

export default ProfilePage;