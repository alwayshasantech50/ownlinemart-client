import CreatorProfile from "@/components/creators/CreatorProfile";

export const metadata = {
    title: "Creator Profile | OwnlineMart",
};

const CreatorProfilePage = async ({ params }) => {
    const { sellerId } = await params;

    return (
        <CreatorProfile
            key={sellerId}
            sellerId={sellerId}
        />
    );
};

export default CreatorProfilePage;