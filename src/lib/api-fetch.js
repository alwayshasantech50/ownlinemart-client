"use client";

import { getAuthHeaders } from "./get-auth-headers";

export const apiFetch = async (path, options = {}) => {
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
    const targetURL = new URL(path, serverURL);

    if (
        targetURL.origin !== serverOrigin ||
        !targetURL.pathname.startsWith("/api/") ||
        targetURL.pathname.startsWith("/api/auth/")
    ) {
        throw new Error("Invalid protected API destination.");
    }

    const authHeaders = await getAuthHeaders();

    const headers = new Headers(options.headers);

    headers.set(
        "Authorization",
        authHeaders.Authorization
    );

    const response = await fetch(
        targetURL.toString(),
        {
            ...options,

            headers,

            credentials: "omit",

            cache: "no-store",

            redirect: "error",
        }
    );

    const data = await response.json().catch(() => null);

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