import RoleDashboardLayout from "@/components/dashboard/RoleDashboardLayout";

export const metadata = {
    title: "Admin Dashboard",
};

const AdminLayout = ({ children }) => {
    return (
        <RoleDashboardLayout role="admin">
            {children}
        </RoleDashboardLayout>
    );
};

export default AdminLayout;