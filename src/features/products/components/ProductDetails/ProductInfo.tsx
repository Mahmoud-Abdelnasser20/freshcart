"use client";

import Rating from "@/src/components/ui/Ratings";
import {
  faArrowRotateLeft,
  faBolt,
  faCartShopping,
  faShareNodes,
  faShieldHalved,
  faTruckFast,
  faX,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Product } from "../../types/Products.types";
import "react-image-gallery/styles/image-gallery.css";
import ImageGallery from "react-image-gallery";
import {
  addProductToCart,
  removeProductFromCart,
} from "@/src/features/cart/server/cart.actions";
import { toast } from "react-toastify";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { useAppSelector } from "@/src/store/store";
import addProductToWishlist, {
  removeProductFromWishlist,
} from "@/src/features/wishlist/server/wishlist.actions";
import { useWishlist } from "@/src/features/wishlist/hooks/useWishlist";

export default function ProductInfo({ product }: { product: Product }) {
  const wishlistState = useAppSelector((state) => state.wishlist);
  const cartState = useAppSelector((state) => state.cart);

  const {
    _id,
    title,
    description,
    images,
    ratingsAverage,
    ratingsQuantity,
    price,
    priceAfterDiscount,
    quantity,
    category,
    subcategory,
    brand,
  } = product;

  const [productQuantity, setQuantity] = useState<number>(1);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);

  const isInWishlist = wishlistState.data.some((item) => item._id === _id);
  const isInCart = cartState.products.some((item) => item.product._id === _id);

  const discountPercent = priceAfterDiscount
    ? Math.round(((price - priceAfterDiscount) / price) * 100)
    : 0;

  const isLowStock = quantity > 0 && quantity < 10;

  const { refreshCart } = useCart();
  const { refreshWishlist } = useWishlist();

  const handleAddToCart = async () => {
    setIsCartLoading(true);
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
      setIsCartLoading(false);
    }
  };

  const handleAddToWishlist = async () => {
    setIsWishlistLoading(true);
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
      setIsWishlistLoading(false);
    }
  };
  return (
    <section className="py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Image */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
              <ImageGallery
                showFullscreenButton={false}
                showNav={false}
                showPlayButton={false}
                items={images.map((image) => {
                  return {
                    original: image,
                    thumbnail: image,
                  };
                })}
              ></ImageGallery>
            </div>
          </div>
          {/* Product Details */}
          <div className="p-6 lg:w-3/4 shadow-sm rounded-xl">
            <div className="flex gap-2">
              <span className="bg-green-100/50 text-primary-500 px-2 py-1 rounded-full text-xs cursor-pointer hover:bg-green-100 transition-colors duration-200">
                {category.name}
              </span>
              <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                {brand.name}
              </span>
            </div>

            <div className="border-b border-b-gray-200 pb-8">
              <h2 className="text-3xl my-2 font-bold text-gray-800">{title}</h2>

              <div className="flex gap-2">
                <Rating rating={ratingsAverage} />
                <span>
                  {ratingsAverage} ({ratingsQuantity} Reviews)
                </span>
              </div>
              <div className="py-3 flex items-center gap-3">
                <span className="text-3xl text-gray-800 font-bold">
                  {priceAfterDiscount} EGP
                </span>
                <span className="text-xl line-through text-gray-400">
                  {price} EGP
                </span>
                <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm">
                  Save {discountPercent}%
                </span>
              </div>
              {quantity > 0 ? (
                <span className="py-1 px-3 bg-green-100 text-primary-500 rounded-full text-sm">
                  {" "}
                  <span className="w-2 h-2 rounded-full bg-green-500"></span> In
                  Stock
                </span>
              ) : (
                <span className="py-1 px-3 bg-red-100 text-red-500 rounded-full text-sm">
                  {" "}
                  <span className="w-2 h-2 rounded-full bg-red-500"></span> Out
                  of Stock
                </span>
              )}
            </div>

            <div className="py-3 space-y-3">
              <p>{description}</p>

              <div>
                <span className="text-sm">Quantity</span>
                <div className="flex items-center gap-3">
                  <div className="flex border-2 border-gray-300 w-fit rounded-xl overflow-hidden">
                    <button
                      disabled={productQuantity === 1}
                      onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                      }
                      className="w-12 h-12 btn bg-white text-2xl enabled:hover:bg-gray-200 enabled:hover:text-primary-500 transition-all duration-200 rounded-none disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={productQuantity}
                      min={1}
                      max={quantity}
                      onChange={(e) =>
                        setQuantity(
                          Math.min(
                            quantity,
                            Math.max(1, Number(e.target.value)),
                          ),
                        )
                      }
                      className="w-12 text-center"
                    />
                    <button
                      disabled={productQuantity === quantity}
                      onClick={() =>
                        setQuantity((prev) => Math.min(quantity, prev + 1))
                      }
                      className="w-12 h-12 btn bg-white text-2xl enabled:hover:bg-gray-200 enabled:hover:text-primary-500 transition-all duration-200 rounded-none disabled:text-gray-500 disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                  {quantity > 0 ? (
                    isLowStock ? (
                      <span className="text-red-500">
                        Only {quantity} in stock!
                      </span>
                    ) : (
                      <span className="text-gray-500">
                        {quantity} available
                      </span>
                    )
                  ) : (
                    <span className="text-red-500">Out of stock</span>
                  )}
                </div>
              </div>

              <div className="w-full bg-gray-100/50 p-3 rounded-lg flex justify-between items-center my-6">
                <p>Total Price:</p>
                <span className="text-2xl text-primary-500 font-bold">
                  {priceAfterDiscount
                    ? priceAfterDiscount * productQuantity
                    : price * productQuantity}{" "}
                  EGP
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {isInCart ? (
                  <button 
                    onClick={handleAddToCart}
                    disabled={isCartLoading}
                    className="btn text-white bg-red-600 flex justify-center items-center gap-2 py-4 hover:bg-red-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCartLoading ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} spin />
                        <span>Removing...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faX} />
                        <span>Remove From Cart</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button 
                    onClick={handleAddToCart}
                    disabled={isCartLoading}
                    className="btn text-white bg-green-600 flex justify-center items-center gap-2 py-4 hover:bg-green-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isCartLoading ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} spin />
                        <span>Adding...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faCartShopping} />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                )}
                <button className="btn text-white bg-gray-800 flex justify-center items-center gap-2 py-4 hover:bg-gray-800/95 transition-colors duration-200">
                  <FontAwesomeIcon icon={faBolt} />
                  <span>Buy Now</span>
                </button>
              </div>

              <div className="flex gap-3 border-b border-b-gray-200 pb-6">
                {isInWishlist ? (
                  <button
                    onClick={handleAddToWishlist}
                    disabled={isWishlistLoading}
                    className="btn flex gap-2 py-3 justify-center items-center text-gray-600 bg-white border-2 border-gray-200 hover:text-red-500 hover:border-red-500 transition-all duration-200 w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isWishlistLoading ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} spin />
                        <span>Removing...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faHeart} />
                        <span>Remove From Wishlist</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={handleAddToWishlist}
                    disabled={isWishlistLoading}
                    className="btn flex gap-2 py-3 justify-center items-center text-gray-600 bg-white border-2 border-gray-200 hover:text-primary-500 hover:border-primary-500 transition-all duration-200 w-full disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isWishlistLoading ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} spin />
                        <span>Adding...</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faHeart} />
                        <span>Add to Wishlist</span>
                      </>
                    )}
                  </button>
                )}

                <button className="btn flex gap-2 py-3 justify-center items-center text-gray-600 bg-white border-2 border-gray-200 hover:text-primary-500 hover:border-primary-500 transition-all duration-200">
                  <FontAwesomeIcon icon={faShareNodes} />
                </button>
              </div>

              <div className="grid grid-cols-3 pt-4">
                <div className="flex gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-primary-600">
                    <FontAwesomeIcon icon={faTruckFast} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-800">Free Delivery</span>
                    <span className="text-xs text-gray-500">
                      Orders over 500 EGP
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-primary-600">
                    <FontAwesomeIcon icon={faArrowRotateLeft} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-800">
                      30 Days Return
                    </span>
                    <span className="text-xs text-gray-500">Money Back</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-primary-600">
                    <FontAwesomeIcon icon={faShieldHalved} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-800">
                      Secure Payment
                    </span>
                    <span className="text-xs text-gray-500">
                      100% Protected
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}