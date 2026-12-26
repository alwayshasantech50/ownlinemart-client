import BuyerCartCheckout from "@/components/cart/BuyerCartCheckout";

export const metadata = {
    title: "Checkout | OwnlineMart",
};

const CheckoutPage = async ({ searchParams }) => {
    const query = await searchParams;

    const productId =
        query.product === undefined
            ? null
            : typeof query.product === "string"
                ? query.product
                : "";

    return (
        <BuyerCartCheckout
            key={productId ?? "cart"}
            mode="checkout"
            directProductId={productId}
        />
    );
};

export default CheckoutPage;