"use client";

import { apiFetch } from "./api-fetch";

const MAX_CART_ITEMS = 20;

const getCartKey = (buyerId) =>
    `ownlinemart-cart:${buyerId}`;

const isValidProductId = (id) =>
    typeof id === "string" &&
    /^[a-fA-F0-9]{24}$/.test(id);

export const isLoginRequired = (error) => {
    return (
        error?.status === 401 ||
        /^unauthorized\.?$/i.test(error?.message || "")
    );
};

export const getCurrentBuyer = async () => {
    const data = await apiFetch("/api/me");

    const user = data.user;

    if (!user || !user.id) {
        throw new Error(
            "Unable to verify your account."
        );
    }

    if (user.role !== "buyer") {
        throw new Error(
            "Only Buyer accounts can purchase products."
        );
    }

    if (
        user.accountStatus &&
        user.accountStatus !== "active"
    ) {
        throw new Error(
            "Your account is not active."
        );
    }

    return user;
};

export const getBuyerCart = (buyerId) => {
    const stored = localStorage.getItem(
        getCartKey(buyerId)
    );

    if (!stored) {
        return [];
    }

    try {
        const ids = JSON.parse(stored);

        if (!Array.isArray(ids)) {
            return [];
        }

        return [
            ...new Set(
                ids
                    .filter(isValidProductId)
                    .map((id) => id.toLowerCase())
            ),
        ].slice(0, MAX_CART_ITEMS);
    } catch {
        return [];
    }
};

export const addBuyerCartItem = (
    buyerId,
    productId
) => {
    if (!isValidProductId(productId)) {
        throw new Error(
            "Invalid product ID."
        );
    }

    const id = productId.toLowerCase();

    const items = getBuyerCart(buyerId);

    if (items.includes(id)) {
        return false;
    }

    if (items.length >= MAX_CART_ITEMS) {
        throw new Error(
            "Your cart can contain up to 20 products."
        );
    }

    localStorage.setItem(
        getCartKey(buyerId),
        JSON.stringify([...items, id])
    );

    return true;
};

export const removeBuyerCartItems = (
    buyerId,
    productIds
) => {
    const removedIds = new Set(
        productIds.map(
            (id) => id.toLowerCase()
        )
    );

    const remaining = getBuyerCart(
        buyerId
    ).filter(
        (id) => !removedIds.has(id)
    );

    localStorage.setItem(
        getCartKey(buyerId),
        JSON.stringify(remaining)
    );

    return remaining;
};

export const quoteBuyerCart = async (
    productIds
) => {
    return apiFetch(
        "/api/products/buyer/cart/quote",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                productIds,
            }),
        }
    );
};

export const formatCartPrice = (paisa) => {
    return `৳${(paisa / 100).toLocaleString(
        "en-BD",
        {
            maximumFractionDigits: 2,
        }
    )}`;
};