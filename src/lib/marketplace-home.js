export const getMarketplaceHome = async () => {
    const serverURL =
        process.env.NEXT_PUBLIC_SERVER_URL?.replace(
            /\/+$/,
            ""
        );

    if (!serverURL) {
        throw new Error(
            "Marketplace server URL is missing."
        );
    }

    const response = await fetch(
        `${serverURL}/api/products/public/home`,
        {
            cache: "no-store",

            signal: AbortSignal.timeout(10000),
        }
    );

    if (!response.ok) {
        throw new Error(
            "Unable to load marketplace information."
        );
    }

    const data = await response.json();

    if (
        !data.success ||
        !data.summary ||
        !Array.isArray(data.categories) ||
        !Array.isArray(data.featuredProducts) ||
        !Array.isArray(data.bestSellingProducts) ||
        !Array.isArray(data.latestProducts) ||
        !Array.isArray(data.featuredCreators) ||
        !Array.isArray(data.customerReviews)
    ) {
        throw new Error(
            "Invalid marketplace response."
        );
    }

    return data;
};