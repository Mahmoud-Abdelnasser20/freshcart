import {
  faCartShopping,
  faCheck,
  faMinus,
  faPlus,
  faTrash,
  faX,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { WishlistItem as WishlistItemType } from "../types/wishlist.types";
import { removeProductFromWishlist } from "../server/wishlist.actions";
import { toast } from "react-toastify";
import { useWishlist } from "../hooks/useWishlist";
import Swal from "sweetalert2";
import { useCart } from "../../cart/hooks/useCart";
import { useAppSelector } from "@/src/store/store";
import {
  addProductToCart,
  removeProductFromCart,
} from "../../cart/server/cart.actions";

export default function WishlistItem({ info }: { info: WishlistItemType }) {
  const cartState = useAppSelector((state) => state.cart);

  const { imageCover, title, id, _id, category, price, priceAfterDiscount } =
    info;

  const { refreshWishlist } = useWishlist();
  const { refreshCart } = useCart();

  const isInCart = cartState.products.some((item) => item.product._id === _id);

  const handleRemove = async () => {
    const result = await Swal.fire({
      html: `<div class="text-center py-2">
              <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#ff0000"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  <line x1="10" y1="11" x2="10" y2="17"></line>
                  <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
              </div>
              <h3 class="text-xl font-bold text-gray-900 mb-2">Remove item?</h3>
              <p class="text-gray-500 text-sm leading-relaxed">
                Remove <span class="font-semibold text-gray-700">${title.slice(0, 40)}${title.length > 40 ? " ... " : ""}</span>
              </p>
            </div>`,

      showCancelButton: true,
      showConfirmButton: true,
      buttonsStyling: false,
      customClass: {
        popup: "rounded-2xl shadow-2xl border-0 p-0",
        htmlContainer: "p-6 m-0",
        actions: "px-6 pb-6 pt-0 gap-3 flex-row-reverse",
        confirmButton:
          "bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition-all",
        cancelButton:
          "bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition-all",
      },
    });

    if (result.isConfirmed) {
      const response = await removeProductFromWishlist(id);
      toast.success("Product removed from wishlist");
      await refreshWishlist();
    }
  };

  const handleAddToCart = async () => {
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
    }
  };

  return (
    <div className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300">
      <div className="p-4 sm:p-5">
        <div className="flex gap-4 sm:gap-6">
          <Link href={""} className="relative shrink-0 group">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-linear-to-br from-gray-50 via-white to-gray-100 p-3">
              <img
                src={imageCover}
                alt={title}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-xl">
              <FontAwesomeIcon icon={faCheck} className="text-[8px]" />
              In Stock
            </div>
          </Link>

          <div className="flex-1 min-w-0 flex flex-col">
            <div className="mb-3">
              <Link href={`/products/${id}`} className="group/title">
                <h3 className="font-semibold text-gray-800 group-hover/title:text-primary-600 transition-colors leading-relaxed">
                  {title}
                </h3>
              </Link>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-block px-2.5 py-1 bg-linear-to-r from-primary-50 to-primary-100 text-primary-700 rounded-xl text-xs">
                  {category.name}
                </span>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-gray-500">
                  SKU: {_id.slice(-6).toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-primary-600 font-bold text-lg">
                  {priceAfterDiscount ? priceAfterDiscount : price} EGP
                </span>
                <span className="text-xs text-gray-400">per unit</span>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center"></div>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleRemove}
                  title="Remove item"
                  aria-label="Remove from cart"
                  className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={faTrash} className="text-sm" />
                </button>
                {isInCart ? (
                  <button onClick={handleAddToCart}
                   className="btn bg-red-600 text-white flex gap-2 items-center hover:bg-red-700 transition-colors duration-200">
                    <FontAwesomeIcon icon={faX} />
                    Remove From Cart
                  </button>
                ) : (
                  <button onClick={handleAddToCart}
                   className="btn bg-primary-600 text-white flex gap-2 items-center hover:bg-primary-700 transition-colors duration-200">
                    <FontAwesomeIcon icon={faCartShopping} />
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
