import ReviewFeed from "@/components/reviews/ReviewFeed";

export const metadata = {
    title: "Customer Reviews | OwnlineMart Dashboard",
};

const SellerReviewsPage = () => {
    return <ReviewFeed mode="seller" />;
};

export default SellerReviewsPage;