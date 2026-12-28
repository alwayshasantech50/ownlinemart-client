import AdminCommerceHistory from "@/components/admin-commerce/AdminCommerceHistory";

export const metadata = {
    title: "Payments | OwnlineMart Dashboard",
};

const AdminPaymentsPage = () => {
    return <AdminCommerceHistory mode="payments" />;
};

export default AdminPaymentsPage;