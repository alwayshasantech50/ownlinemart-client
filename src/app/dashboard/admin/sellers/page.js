import {
    requireDashboardUser,
} from "@/lib/require-dashboard-user";

import AdminSellerApplications from "@/components/seller-applications/AdminSellerApplications";

export const metadata = {
    title: "Seller Applications",
};

const SellerApplicationsPage = async () => {
    await requireDashboardUser(
        "admin",

        "/dashboard/admin/sellers"
    );

    return <AdminSellerApplications />;
};

export default SellerApplicationsPage;