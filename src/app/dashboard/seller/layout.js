import RoleDashboardLayout from "@/components/dashboard/RoleDashboardLayout";

export const metadata = {
    title: "Seller Dashboard",
};

const SellerLayout = ({ children }) => {
    return (
        <RoleDashboardLayout role="seller">
            {children}
        </RoleDashboardLayout>
    );
};

export default SellerLayout;