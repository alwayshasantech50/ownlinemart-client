import Link from "next/link";
import ContentPage from "@/components/shared/ContentPage";

export const metadata = {
    title: "Become a Seller",
};

const BecomeSellerPage = () => {
    return (
        <ContentPage
            title="Turn your creativity into opportunity."
            description="Publish your digital products, reach new customers, and track your sales through OwnlineMart. Sellers earn 90% of each successful product sale before any applicable processing costs."
        >
            <Link
                href="/register"
                className="btn btn-primary px-6"
            >
                Create an account
            </Link>
        </ContentPage>
    );
};

export default BecomeSellerPage;