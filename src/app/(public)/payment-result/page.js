import PaymentPending from "@/components/payments/PaymentPending";

export const metadata = {
    title: "Payment Status | OwnlineMart",
};

const PaymentResultPage = async ({
    searchParams,
}) => {
    const query = await searchParams;

    const orderId =
        typeof query.orderId === "string"
            ? query.orderId
            : "";

    return (
        <PaymentPending
            key={orderId}
            orderId={orderId}
        />
    );
};

export default PaymentResultPage;