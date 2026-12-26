import BuyerCartCheckout from "@/components/cart/BuyerCartCheckout";

export const metadata = {
    title: "Shopping Cart | OwnlineMart",
};

const CartPage = () => {
    return (
        <BuyerCartCheckout mode="cart" />
    );
};

export default CartPage;