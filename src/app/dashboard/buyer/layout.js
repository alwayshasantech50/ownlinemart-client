import RoleDashboardLayout from "@/components/dashboard/RoleDashboardLayout";

export const metadata = {
    title: "Buyer Dashboard",
};

const BuyerLayout = ({ children }) => {
    return (
        <RoleDashboardLayout role="buyer">
            {children}
        </RoleDashboardLayout>
    );
};

export default BuyerLayout;