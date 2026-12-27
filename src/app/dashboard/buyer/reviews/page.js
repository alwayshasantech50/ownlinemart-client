import ReviewFeed from "@/components/reviews/ReviewFeed";

export const metadata = {
    title: "My Reviews | OwnlineMart Dashboard",
};

const BuyerReviewsPage = () => {
    return <ReviewFeed mode="buyer" />;
};

export default BuyerReviewsPage;