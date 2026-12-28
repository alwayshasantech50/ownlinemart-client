"use client";

import {
    useMemo,
    useSyncExternalStore,
} from "react";

const STORAGE_KEY =
    "ownlinemart-recently-viewed";

const CHANGE_EVENT =
    "ownlinemart-history-change";

const MAX_RECENT_ITEMS = 8;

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
        ].slice(0, MAX_RECENT_ITEMS);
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

export const useRecentlyViewedIds = () => {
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

export const recordRecentlyViewedProduct = (
    productId
) => {
    if (!isValidProductId(productId)) {
        return;
    }

    try {
        const id =
            productId.toLowerCase();

        const existing =
            parseProductIds(
                getSnapshot()
            );

        if (existing[0] === id) {
            return;
        }

        const updated = [
            id,

            ...existing.filter(
                (item) => item !== id
            ),
        ].slice(0, MAX_RECENT_ITEMS);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated)
        );

        window.dispatchEvent(
            new Event(CHANGE_EVENT)
        );
    } catch {
        // Browsing history is optional.
        // Storage errors must not interrupt
        // the product details page.
    }
};

export const clearRecentlyViewedProducts = () => {
    localStorage.removeItem(
        STORAGE_KEY
    );

    window.dispatchEvent(
        new Event(CHANGE_EVENT)
    );
};