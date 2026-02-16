"use client";

import { useState } from "react";

import {
  faArrowsRotate,
  faCheck,
  faEye,
  faHeart,
  faPlus,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Product } from "../types/Products.types";
import Rating from "@/src/components/ui/Ratings";
import {
  addProductToCart,
  removeProductFromCart,
} from "../../cart/server/cart.actions";
import { toast } from "react-toastify";
import { useCart } from "../../cart/hooks/useCart";
import Link from "next/link";
import addProductToWishlist, {
  removeProductFromWishlist,
} from "../../wishlist/server/wishlist.actions";
import { useWishlist } from "../../wishlist/hooks/useWishlist";
import { useAppSelector } from "@/src/store/store";

export default function ProductCard({ info }: { info: Product }) {
  const [isLoading, setIsLoading] = useState(false);
  const [wishlistIsLoading, setWishlistIsLoading] = useState(false);

  const wishlistState = useAppSelector((state) => state.wishlist);
  const cartState = useAppSelector((state) => state.cart);

  const {
    _id,
    category,
    title,
    imageCover,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
  } = info;

  const isInWishlist = wishlistState.data.some((item) => item._id === _id);
  const isInCart = cartState.products.some((item) => item.product._id === _id);

  const onSale = priceAfterDiscount ? priceAfterDiscount < price : false;
  const discountPercent = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const { refreshCart } = useCart();
  const { refreshWishlist } = useWishlist();

  const handleAddToCart = async () => {
    setIsLoading(true);
    try {
      if (isInCart) {
        await removeProductFromCart(_id);
        await refreshCart();
      } else {
        const response = await addProductToCart({ productId: _id });
        if (response.status === "success") {
          toast.success(response.message);
          await refreshCart();
        } else {
          toast.error("Server error");
          console.log(response.status);
        }
      }
    } catch (error) {
      toast.error("Failed to add to cart. Please sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToWishlist = async () => {
    setWishlistIsLoading(true);
    try {
      if (isInWishlist) {
        await removeProductFromWishlist(_id);
        await refreshWishlist();
      } else {
        const response = await addProductToWishlist({ productId: _id });
        if (response.status === "success") {
          toast.success("Added product to wishlist");
          await refreshWishlist();
        } else {
          toast.error("Server error");
          console.log(response.status);
        }
      }
    } catch (error) {
      toast.error("Failed to add to wishlist. Please sign in.");
    } finally {
      setWishlistIsLoading(false);
    }
  };
  return (
    <div className="flex flex-col h-full max-w-75 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm relative hover:shadow-lg hover:-translate-y-1 transition-all duration-200 mx-auto w-full">
      {/* Top Actions & Badge */}
      <div className="flex justify-between items-start mb-2">
        {priceAfterDiscount ? (
          <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-lg absolute">
            {discountPercent}%
          </span>
        ) : (
          <></>
        )}

        <div className="flex flex-col gap-2 absolute right-4">
          <button
            disabled={wishlistIsLoading}
            onClick={handleAddToWishlist}
            className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:text-red-500 transition-colors disabled:cursor-not-allowed"
          >
            {wishlistIsLoading ? (
              <FontAwesomeIcon
                icon={faSpinner}
                className="text-lg text-red-500"
                spin
              />
            ) : isInWishlist ? (
              <FontAwesomeIcon
                icon={faHeart}
                className="text-lg text-red-500"
              />
            ) : (
              <FontAwesomeIcon icon={faHeart} className="text-lg" />
            )}
          </button>
          <button className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:text-blue-500 transition-colors">
            <FontAwesomeIcon icon={faArrowsRotate} className="text-lg" />
          </button>
          <Link href={`/products/${_id}`}>
            <button className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 hover:text-green-500 transition-colors">
              <FontAwesomeIcon icon={faEye} className="text-lg" />
            </button>
          </Link>
        </div>
      </div>

      {/* Product Image */}
      <div className="flex justify-center mb-4">
        <img src={imageCover} alt={title} className="h-48 object-contain" />
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <p className="text-gray-500 text-sm">{category.name}</p>
        <Link href={`/products/${_id}`}>
          <h3 className="text-gray-800 text-lg leading-tight line-clamp-2 hover:text-primary-600 transition-colors duration-200">
            {title}
          </h3>
        </Link>

        {/* Ratings */}
        <div className="flex items-center gap-1 pt-1">
          <div className="flex text-yellow-400 text-sm">
            <Rating rating={ratingsAverage}></Rating>
          </div>
          <span className="text-gray-500 text-sm font-medium ml-1">
            {ratingsAverage} ({ratingsQuantity})
          </span>
        </div>
      </div>

      {/* Price and Add Button */}
      <div className="flex justify-between items-center mt-auto pt-4">
        <div className="flex items-center gap-2 w-4">
          {priceAfterDiscount ? (
            <>
              <div className="flex flex-col">
                <span className="text-primary-600 font-bold text-lg">
                  {priceAfterDiscount}EGP
                </span>
                <span className="text-gray-400 line-through text-sm">
                  {price}EGP
                </span>
              </div>
            </>
          ) : (
            <>
              <span className="text-primary-600 font-bold text-lg">
                {price}EGP
              </span>
            </>
          )}
        </div>

        <button
          onClick={handleAddToCart}
          disabled={isLoading}
          className="bg-primary-600 w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-green-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <FontAwesomeIcon icon={faSpinner} className="text-xl" spin />
          ) : isInCart ? (
            <FontAwesomeIcon icon={faCheck} className="text-xl" />
          ) : (
            <FontAwesomeIcon icon={faPlus} className="text-xl" />
          )}
        </button>
      </div>
    </div>
  );
}
