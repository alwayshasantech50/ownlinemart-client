import DashboardOverview from "@/components/dashboard/DashboardOverview";

import AdminOverviewAnalytics from "@/components/admin-commerce/AdminOverviewAnalytics";

export const metadata = {
    title: "Admin Overview | OwnlineMart Dashboard",
};

const AdminDashboardPage = () => {
    return (
        <DashboardOverview role="admin">
            <AdminOverviewAnalytics />
        </DashboardOverview>
    );
};

export default AdminDashboardPage;