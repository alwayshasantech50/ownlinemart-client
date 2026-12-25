"use client";

import { authClient } from "./auth-client";

export const getAuthHeaders = async () => {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        const authError = new Error(
            error?.message ||
            "Please log in to continue."
        );

        authError.status = error?.status || 401;

        throw authError;
    }

    return {
        Authorization: `Bearer ${data.token}`,
    };
};