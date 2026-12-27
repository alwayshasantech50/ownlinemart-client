import PurchaseReviewForm from "@/components/reviews/PurchaseReviewForm";

export const metadata = {
    title: "Product Review | OwnlineMart Dashboard",
};

const PurchaseReviewPage = async ({ params }) => {
    const { orderId, productId } = await params;

    return (
        <PurchaseReviewForm
            key={`${orderId}-${productId}`}
            orderId={orderId}
            productId={productId}
        />
    );
};

export default PurchaseReviewPage;