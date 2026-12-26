import PublicProductDetails from "@/components/products/PublicProductDetails";

export const metadata = {
    title: "Product Details | OwnlineMart",
};

const ProductDetailsPage = async ({ params }) => {
    const { id } = await params;

    return (
        <PublicProductDetails productId={id} />
    );
};

export default ProductDetailsPage;