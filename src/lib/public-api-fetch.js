"use client";

export const publicApiFetch = async (path) => {
    const serverURL = process.env.NEXT_PUBLIC_SERVER_URL
        ?.replace(/\/+$/, "");

    if (!serverURL) {
        throw new Error(
            "Server URL is not configured."
        );
    }

    if (
        typeof path !== "string" ||
        !path.startsWith("/api/")
    ) {
        throw new Error("Invalid API path.");
    }

    const serverOrigin = new URL(serverURL).origin;

    const targetURL = new URL(
        path,
        serverURL
    );

    const isPublicProductRoute =
        /^\/api\/products\/public(\/[a-fA-F0-9]{24})?$/.test(
            targetURL.pathname
        );

    const isPublicCreatorRoute =
        /^\/api\/products\/public\/creators\/[a-zA-Z0-9_-]{1,128}$/.test(
            targetURL.pathname
        );

    const isPublicReviewRoute =
        /^\/api\/reviews\/public\/[a-fA-F0-9]{24}$/.test(
            targetURL.pathname
        );

    if (
        targetURL.origin !== serverOrigin ||
        (
            !isPublicProductRoute &&
            !isPublicCreatorRoute &&
            !isPublicReviewRoute
        )
    ) {
        throw new Error(
            "Invalid public API destination."
        );
    }

    const response = await fetch(
        targetURL.toString(),
        {
            method: "GET",
            credentials: "omit",
            cache: "no-store",
            redirect: "error",
        }
    );

    const data = await response.json().catch(
        () => null
    );

    if (!response.ok) {
        const error = new Error(
            data?.message ||
            "Unable to complete your request."
        );

        error.status = response.status;

        throw error;
    }

    return data;
};