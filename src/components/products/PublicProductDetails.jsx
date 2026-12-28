"use client";

import { useEffect, useState } from "react";

import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import { ArrowLeft, FileArchive, Star } from "lucide-react";

import { publicApiFetch } from "@/lib/public-api-fetch";

import { formatFileSize } from "@/lib/product-upload";

import { formatProductPrice } from "./PublicProductCard";

import ProductPurchaseActions from "./ProductPurchaseActions";

import ReviewFeed from "@/components/reviews/ReviewFeed";

import WishlistButton from "@/components/wishlist/WishlistButton";

import CompareButton from "@/components/comparison/CompareButton";

import { recordRecentlyViewedProduct } from "@/lib/recently-viewed";

import RecentlyViewedProducts from "./RecentlyViewedProducts";

const PublicProductDetails = ({ productId }) => {
  const reduceMotion = useReducedMotion();

  const [product, setProduct] = useState(null);

  const [activeImage, setActiveImage] = useState(0);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [reload, setReload] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadProduct = async () => {
      try {
        const data = await publicApiFetch(`/api/products/public/${productId}`);

        if (!ignore) {
          if (
            !data.product ||
            data.product._id !== String(productId).toLowerCase()
          ) {
            throw new Error("Invalid product response.");
          }

          setProduct(data.product);

          recordRecentlyViewedProduct(data.product._id);
        }
      } catch (error) {
        if (!ignore) {
          setError(error.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      ignore = true;
    };
  }, [productId, reload]);

  if (loading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <span
          role="status"
          aria-label="Loading product"
          className="loading loading-spinner loading-lg text-primary"
        />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="text-2xl font-bold">Product unavailable</h1>

        <p className="mt-3 text-sm text-slate-500">
          {error || "This product could not be found."}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setError("");
              setLoading(true);
              setReload((previous) => previous + 1);
            }}
            className="btn btn-outline"
          >
            Try again
          </button>

          <Link href="/explore-products" className="btn btn-primary">
            Explore products
          </Link>
        </div>
      </div>
    );
  }

  const images = [product.thumbnail, ...(product.previewImages || [])];

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <Link href="/explore-products" className="btn btn-ghost btn-sm mb-6">
        <ArrowLeft size={17} />
        Back to explore
      </Link>

      <div className="grid items-start gap-8 lg:grid-cols-2">
        {/* Product image gallery */}

        <div className="min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[activeImage]}
            alt={product.name}
            className="aspect-[3/2] w-full rounded-2xl border border-base-300 object-cover"
          />

          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                aria-label={`View preview ${index + 1}`}
                aria-pressed={index === activeImage}
                onClick={() => setActiveImage(index)}
                className={`overflow-hidden rounded-xl border-2 ${
                  index === activeImage ? "border-primary" : "border-base-300"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt={`Preview ${index + 1}`}
                  className="aspect-video w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product information */}

        <div className="space-y-5 rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-primary">
              {product.categoryName}
            </p>

            <div className="flex items-center gap-2">
              <CompareButton productId={product._id} />

              <WishlistButton productId={product._id} />
            </div>
          </div>

          <h1 className="break-words text-3xl font-extrabold sm:text-4xl">
            {product.name}
          </h1>

          {/* Public creator profile link */}

          <p className="text-sm text-slate-500">
            Created by{" "}
            <Link
              href={`/creators/${encodeURIComponent(product.sellerId)}`}
              className="font-semibold text-primary hover:underline"
            >
              {product.sellerName}
            </Link>
          </p>

          {/* Product rating */}

          <div className="flex items-center gap-2">
            <Star size={18} className="fill-amber-400 text-amber-400" />

            <strong>{Number(product.averageRating || 0).toFixed(1)}</strong>

            <span className="text-sm text-slate-500">
              ({product.totalReviews || 0} reviews)
            </span>
          </div>

          <p className="text-sm leading-7">{product.shortDescription}</p>

          {/* Product pricing */}

          <div className="flex flex-wrap items-end gap-3">
            <span className="text-3xl font-extrabold text-primary">
              {formatProductPrice(product.effectivePriceInPaisa)}
            </span>

            {product.discountPriceInPaisa != null && (
              <span className="text-sm text-slate-500 line-through">
                {formatProductPrice(product.priceInPaisa)}
              </span>
            )}
          </div>

          {/* Add to Cart and Buy Now */}

          <ProductPurchaseActions productId={product._id} />

          {/* Digital file information */}

          <div className="flex items-center gap-3 rounded-xl bg-base-200 p-4">
            <FileArchive size={24} className="text-primary" />

            <div>
              <p className="text-sm font-semibold">Digital product</p>

              <p className="text-xs text-slate-500">
                {product.fileType} · {formatFileSize(product.fileSize || 0)}
              </p>
            </div>
          </div>

          {/* Product tags */}

          <div className="flex flex-wrap gap-2">
            {(product.tags || []).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-base-200 px-3 py-1 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Full product description */}

      <div className="mt-8 rounded-2xl border border-base-300 bg-base-100 p-6 sm:p-8">
        <h2 className="text-xl font-bold">About this product</h2>

        <ReviewFeed key={productId} mode="public" productId={productId} />

        <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-8">
          {product.description}
        </p>

        <p className="mt-5 text-xs text-slate-500">
          Last updated:{" "}
          {new Date(product.updatedAt).toLocaleDateString("en-GB")}
        </p>
      </div>
      
      <RecentlyViewedProducts
        excludeProductId={product._id}
        className="mt-12"
      />
    </motion.section>
  );
};

export default PublicProductDetails;
