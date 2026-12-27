import DashboardOverview from "@/components/dashboard/DashboardOverview";

import BuyerOverviewAnalytics from "@/components/dashboard/BuyerOverviewAnalytics";

export const metadata = {
    title: "Buyer Overview | OwnlineMart Dashboard",
};

const BuyerDashboardPage = () => {
    return (
        <DashboardOverview role="buyer">
            <BuyerOverviewAnalytics />
        </DashboardOverview>
    );
};

export default BuyerDashboardPage;