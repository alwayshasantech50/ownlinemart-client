import RoleProfilePage from "@/components/profile/RoleProfilePage";

export const metadata = {
    title: "Admin Profile",
};

const AdminProfilePage = () => {
    return <RoleProfilePage role="admin" />;
};

export default AdminProfilePage;