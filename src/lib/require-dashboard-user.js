import { cache } from "react";
import { redirect } from "next/navigation";

import { getServerSession } from "./get-server-session";

const readSession = cache(getServerSession);

export const requireDashboardUser = async (
    role,
    destination = `/dashboard/${role}`
) => {
    const user = await readSession();

    if (!user) {
        redirect(
            `/login?next=${encodeURIComponent(destination)}`
        );
    }

    if (
        user.role !== role ||
        user.accountStatus !== "active"
    ) {
        redirect("/unauthorized");
    }

    return user;
};