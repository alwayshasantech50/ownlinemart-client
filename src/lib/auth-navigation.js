export const dashboardRoles = [
    "buyer",
    "seller",
    "admin",
];

export const getDashboardPath = (role) => {
    if (!dashboardRoles.includes(role)) {
        return null;
    }

    return `/dashboard/${role}`;
};

export const getSafeRedirect = (value) => {
    const fallback = "/dashboard";

    if (
        typeof value !== "string" ||
        !value.startsWith("/") ||
        value.startsWith("//") ||
        /[\u0000-\u0020\\]/.test(value)
    ) {
        return fallback;
    }

    try {
        const origin = "https://ownlinemart.invalid";
        const url = new URL(value, origin);

        if (
            url.origin !== origin ||
            url.pathname.startsWith("//") ||
            /%2f|%5c/i.test(url.pathname) ||
            /^\/(api|login|register)(\/|$)/i.test(url.pathname)
        ) {
            return fallback;
        }

        return url.pathname + url.search + url.hash;
    } catch {
        return fallback;
    }
};