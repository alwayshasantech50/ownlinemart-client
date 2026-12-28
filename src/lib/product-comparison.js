"use client";

import {
    useMemo,
    useSyncExternalStore,
} from "react";

const STORAGE_KEY =
    "ownlinemart-compare-products";

const CHANGE_EVENT =
    "ownlinemart-comparison-change";

export const MAX_COMPARE_ITEMS = 3;

const EMPTY_SNAPSHOT = "[]";

const isValidProductId = (id) =>
    typeof id === "string" &&
    /^[a-fA-F0-9]{24}$/.test(id);

const getSnapshot = () => {
    try {
        return localStorage.getItem(
            STORAGE_KEY
        ) || EMPTY_SNAPSHOT;
    } catch {
        return EMPTY_SNAPSHOT;
    }
};

const getServerSnapshot = () =>
    EMPTY_SNAPSHOT;

const parseProductIds = (stored) => {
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
        ].slice(0, MAX_COMPARE_ITEMS);
    } catch {
        return [];
    }
};

const subscribe = (callback) => {
    const handleStorage = (event) => {
        if (
            event.key === STORAGE_KEY ||
            event.key === null
        ) {
            callback();
        }
    };

    window.addEventListener(
        "storage",
        handleStorage
    );

    window.addEventListener(
        CHANGE_EVENT,
        callback
    );

    return () => {
        window.removeEventListener(
            "storage",
            handleStorage
        );

        window.removeEventListener(
            CHANGE_EVENT,
            callback
        );
    };
};

const writeCompareProducts = (ids) => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(ids)
    );

    window.dispatchEvent(
        new Event(CHANGE_EVENT)
    );
};

export const getCompareProducts = () =>
    parseProductIds(getSnapshot());

export const useCompareIds = () => {
    const snapshot =
        useSyncExternalStore(
            subscribe,
            getSnapshot,
            getServerSnapshot
        );

    return useMemo(
        () => parseProductIds(snapshot),
        [snapshot]
    );
};

export const toggleCompareProduct = (
    productId
) => {
    if (!isValidProductId(productId)) {
        throw new Error(
            "Invalid product ID."
        );
    }

    const id =
        productId.toLowerCase();

    const products =
        getCompareProducts();

    if (products.includes(id)) {
        writeCompareProducts(
            products.filter(
                (item) => item !== id
            )
        );

        return false;
    }

    if (
        products.length >=
        MAX_COMPARE_ITEMS
    ) {
        throw new Error(
            "You can compare up to 3 products at a time."
        );
    }

    writeCompareProducts([
        ...products,
        id,
    ]);

    return true;
};

export const removeCompareProduct = (
    productId
) => {
    const products =
        getCompareProducts();

    writeCompareProducts(
        products.filter(
            (id) => id !== productId
        )
    );
};

export const clearCompareProducts = () => {
    localStorage.removeItem(
        STORAGE_KEY
    );

    window.dispatchEvent(
        new Event(CHANGE_EVENT)
    );
};