"use client";

const allowedLinks = new Set([
    "/",
    "/login",
    "/cart",
    "/explore-products",
    "/become-a-seller",
    "/how-it-works",
    "/compare-products",
    "/dashboard/buyer/purchases",
    "/dashboard/buyer/downloads",
    "/dashboard/buyer/reviews",
    "/dashboard/buyer/wishlist",
    "/dashboard/seller/products/add",
    "/dashboard/seller/products",
    "/dashboard/seller/sales",
    "/dashboard/seller/earnings",
]);

export const requestSupportReply = async (
    message,
    signal
) => {
    const serverURL =
        process.env.NEXT_PUBLIC_SERVER_URL
            ?.replace(/\/+$/, "");

    if (!serverURL) {
        throw new Error(
            "Server URL is not configured."
        );
    }

    const server = new URL(serverURL);

    if (
        !["http:", "https:"].includes(server.protocol) ||
        server.username ||
        server.password
    ) {
        throw new Error("Invalid server URL.");
    }

    const targetURL = new URL(
        "/api/support/public/chat",
        server
    );

    const response = await fetch(
        targetURL.toString(),
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                message,
            }),

            credentials: "omit",

            cache: "no-store",

            redirect: "error",

            signal,
        }
    );

    const data = await response.json()
        .catch(() => null);

    if (!response.ok) {
        throw new Error(
            data?.message ||
            "Unable to contact AI Buddy22L."
        );
    }

    if (
        data?.success !== true ||
        typeof data.answer !== "string" ||
        !["ai", "standard"].includes(data.source)
    ) {
        throw new Error(
            "Invalid chatbot response."
        );
    }

    const links = Array.isArray(data.links)
        ? data.links.filter(
            (link) =>
                typeof link?.label === "string" &&
                allowedLinks.has(link.href)
        )
        : [];

    return {
        answer: data.answer,
        source: data.source,
        links,
    };
};