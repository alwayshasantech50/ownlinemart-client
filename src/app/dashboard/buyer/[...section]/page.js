import DashboardSection from "@/components/dashboard/DashboardSection";

const BuyerSectionPage = async ({ params }) => {
    const { section } = await params;

    return (
        <DashboardSection
            role="buyer"
            section={section}
        />
    );
};

export default BuyerSectionPage;