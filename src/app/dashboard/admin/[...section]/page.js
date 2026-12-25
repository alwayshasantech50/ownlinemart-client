import DashboardSection from "@/components/dashboard/DashboardSection";

const AdminSectionPage = async ({ params }) => {
    const { section } = await params;

    return (
        <DashboardSection
            role="admin"
            section={section}
        />
    );
};

export default AdminSectionPage;