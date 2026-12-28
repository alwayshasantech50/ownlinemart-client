const createLink = (
    role,
    path,
    name,
    icon,
    description
) => ({
    name,

    href: `/dashboard/${role}${path ? `/${path}` : ""}`,

    icon,

    description,
});

export const dashboardNavigation = {
    buyer: [
        createLink(
            "buyer",
            "",
            "Overview",
            "overview"
        ),
        createLink(
            "buyer",
            "purchases",
            "My Purchases",
            "purchases",
            "Manage your orders and purchase history."
        ),
        createLink(
            "buyer",
            "downloads",
            "My Downloads",
            "downloads",
            "Access your purchased digital products."
        ),
        createLink(
            "buyer",
            "reviews",
            "My Reviews",
            "reviews",
            "Manage your product ratings and reviews."
        ),
        createLink(
            "buyer",
            "wishlist",
            "Wishlist",
            "wishlist",
            "Find the creative resources you saved."
        ),
        createLink(
            "buyer",
            "profile",
            "Profile",
            "profile",
            "Manage your personal account information."
        ),
    ],

    seller: [
        createLink(
            "seller",
            "",
            "Overview",
            "overview"
        ),
        createLink(
            "seller",
            "products/add",
            "Add Product",
            "addProduct",
            "Submit a new digital product for approval."
        ),
        createLink(
            "seller",
            "products",
            "My Products",
            "products",
            "Manage your marketplace product listings."
        ),
        createLink(
            "seller",
            "sales",
            "Sales",
            "sales",
            "Monitor purchases of your digital products."
        ),
        createLink(
            "seller",
            "earnings",
            "Earnings",
            "earnings",
            "Track revenue and platform commissions."
        ),
        createLink(
            "seller",
            "reviews",
            "Reviews",
            "reviews",
            "Read feedback from verified customers."
        ),
        createLink(
            "seller",
            "profile",
            "Profile",
            "profile",
            "Manage your creator profile."
        ),
    ],

    admin: [
        createLink(
            "admin",
            "",
            "Overview",
            "overview"
        ),
        createLink(
            "admin",
            "users",
            "All Users",
            "users",
            "Manage user roles and account activity."
        ),
        createLink(
            "admin",
            "sellers",
            "Seller Applications",
            "sellers",
            "Review and process seller applications."
        ),
        createLink(
            "admin",
            "products",
            "All Products",
            "products",
            "Moderate marketplace product listings."
        ),
        createLink(
            "admin",
            "categories",
            "Categories",
            "products",
            "Manage marketplace product categories."
        ),
        createLink(
            "admin",
            "orders",
            "All Orders",
            "sales",
            "Monitor marketplace orders."
        ),
        createLink(
            "admin",
            "payments",
            "Payments",
            "payments",
            "Monitor payment transactions and verification statuses."
        ),
        createLink(
            "admin",
            "reviews",
            "Reviews",
            "reviews",
            "Moderate marketplace customer reviews."
        ),
        createLink(
            "admin",
            "profile",
            "Profile",
            "profile",
            "Manage your administrator profile."
        ),
    ],
};

export const getActiveDashboardLink = (
    role,
    pathname
) => {
    const links = dashboardNavigation[role] || [];

    const exactMatch = links.find(
        (link) => link.href === pathname
    );

    if (exactMatch) {
        return exactMatch;
    }

    const basePath = `/dashboard/${role}`;

    return (
        links
            .filter(
                (link) =>
                    link.href !== basePath &&
                    pathname?.startsWith(`${link.href}/`)
            )
            .sort(
                (a, b) =>
                    b.href.length - a.href.length
            )[0] || links[0]
    );
};