"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";

import { authClient } from "@/lib/auth-client";

import { apiFetch } from "@/lib/api-fetch";

import { isLoginRequired } from "@/lib/buyer-cart";

const WishlistContext = createContext(null);

const WISHLIST_API = "/api/products/buyer/wishlist";

const readWishlist = async (buyerId, signal) => {
  const data = await apiFetch(WISHLIST_API, {
    signal,
  });

  if (
    data.buyerId !== buyerId ||
    !Array.isArray(data.productIds) ||
    !Array.isArray(data.products) ||
    !Array.isArray(data.unavailableIds)
  ) {
    throw new Error("Unable to verify your wishlist.");
  }

  return {
    ownerId: buyerId,

    status: "ready",

    productIds: data.productIds,

    products: data.products,

    unavailableIds: data.unavailableIds,

    error: "",
  };
};

const getErrorStatus = (error) => {
  if (isLoginRequired(error)) {
    return "guest";
  }

  if (error.status === 403) {
    return "forbidden";
  }

  return "error";
};

export const WishlistProvider = ({ children }) => {
  const { data: session, isPending: sessionPending } = authClient.useSession();

  const account = session?.user;

  const accountId = account?.id || null;

  // Only active buyer accounts can access wishlists.

  const isActiveBuyer =
    account?.role === "buyer" && account?.accountStatus === "active";

  const buyerId = !sessionPending && isActiveBuyer ? accountId : null;

  const [snapshot, setSnapshot] = useState(null);

  const [pending, setPending] = useState(null);

  const [reload, setReload] = useState(0);

  const mutationRef = useRef(null);

  // Prevent wishlist information from being shared
  // between different accounts.

  const current = buyerId && snapshot?.ownerId === buyerId ? snapshot : null;

  const status = sessionPending
    ? "loading"
    : !accountId
      ? "guest"
      : !buyerId
        ? "forbidden"
        : current?.status || "loading";

  const pendingId =
    buyerId && pending?.ownerId === buyerId ? pending.productId : null;

  useEffect(() => {
    // Do not request wishlist data for guests,
    // sellers, administrators or restricted buyers.

    if (!buyerId || sessionPending) return;

    const controller = new AbortController();

    const loadWishlist = async () => {
      try {
        const data = await readWishlist(buyerId, controller.signal);

        if (controller.signal.aborted) return;

        setSnapshot(data);
      } catch (error) {
        if (controller.signal.aborted) return;

        setSnapshot({
          ownerId: buyerId,

          status: getErrorStatus(error),

          error: error.message,
        });
      }
    };

    loadWishlist();

    return () => {
      controller.abort();

      const operation = mutationRef.current;

      if (operation?.ownerId === buyerId) {
        operation.controller.abort();

        mutationRef.current = null;
      }
    };
  }, [buyerId, sessionPending, reload]);

  const refresh = useCallback(() => {
    if (!buyerId || sessionPending || mutationRef.current) {
      return;
    }

    setSnapshot(null);

    setReload((previous) => previous + 1);
  }, [buyerId, sessionPending]);

  const setSaved = async (productId, shouldSave) => {
    if (!buyerId || status !== "ready") {
      throw new Error("Your wishlist is not available.");
    }

    if (mutationRef.current) {
      throw new Error("Please wait for the current wishlist request.");
    }

    const controller = new AbortController();

    const operation = {
      ownerId: buyerId,

      productId,

      controller,
    };

    mutationRef.current = operation;

    setPending(operation);

    try {
      const data = await apiFetch(
        `${WISHLIST_API}/${encodeURIComponent(productId)}`,
        {
          method: shouldSave ? "PUT" : "DELETE",

          signal: controller.signal,
        },
      );

      if (controller.signal.aborted) {
        return null;
      }

      if (
        data.buyerId !== buyerId ||
        data.productId !== productId ||
        data.saved !== shouldSave
      ) {
        throw new Error("Unable to verify the wishlist update.");
      }

      try {
        const updated = await readWishlist(buyerId, controller.signal);

        if (!controller.signal.aborted) {
          setSnapshot(updated);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return null;
        }

        setSnapshot({
          ownerId: buyerId,

          status: "error",

          error: "Wishlist updated. Please refresh the list.",
        });
      }

      return data.saved;
    } catch (error) {
      if (controller.signal.aborted) {
        return null;
      }

      const errorStatus = getErrorStatus(error);

      if (errorStatus !== "error") {
        setSnapshot({
          ownerId: buyerId,

          status: errorStatus,

          error: error.message,
        });
      }

      throw error;
    } finally {
      if (mutationRef.current === operation) {
        mutationRef.current = null;
      }

      setPending((previous) => (previous === operation ? null : previous));
    }
  };

  const value = {
    status,

    productIds: current?.productIds || [],

    products: current?.products || [],

    unavailableIds: current?.unavailableIds || [],

    error: current?.error || "",

    pendingId,

    setSaved,

    refresh,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider.");
  }

  return context;
};
