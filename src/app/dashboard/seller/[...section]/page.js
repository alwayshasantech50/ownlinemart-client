import DashboardSection from "@/components/dashboard/DashboardSection";

const SellerSectionPage = async ({ params }) => {
    const { section } = await params;

    return (
        <DashboardSection
            role="seller"
            section={section}
        />
    );
};

export default SellerSectionPage;