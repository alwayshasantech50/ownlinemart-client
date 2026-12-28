import AdminCommerceHistory from "@/components/admin-commerce/AdminCommerceHistory";

export const metadata = {
    title: "All Orders | OwnlineMart Dashboard",
};

const AdminOrdersPage = () => {
    return <AdminCommerceHistory mode="orders" />;
};

export default AdminOrdersPage;