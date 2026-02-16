"use client";

import { useAppSelector } from "@/src/store/store";
import { faShoppingCart, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import CartItem from "../components/CartItem";
import CartSummary from "../components/CartSummary";
import Swal from "sweetalert2";
import { clearCartAction } from "../server/cart.actions";
import { toast } from "react-toastify";
import { useCart } from "../hooks/useCart";

export default function CartScreen() {
  const { numOfCartItems, products, totalCartPrice } = useAppSelector(
    (state) => state.cart,
  );

  const { refreshCart } = useCart();

  const handleClearCart = async () => {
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
              <h3 class="text-xl font-bold text-gray-900 mb-2">Clear Cart?</h3>
              <p class="text-gray-500 text-sm leading-relaxed">
                Remove <span class="font-semibold text-gray-700">All Cart Items?</span>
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
      const response = await clearCartAction();
      toast.success("Cart cleared");
      await refreshCart();
    }
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
              <Link href={"/"} className="hover:text-primary-600 transition">
                Home
              </Link>
              <span>/</span>
              <span className="text-gray-800 font-medium">Shopping Cart</span>
            </nav>

            <div className="flex items-center justify-between">
              <div>
                <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-800">
                  <span className="bg-linear-to-r from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon icon={faShoppingCart} />
                  </span>
                  Shopping Cart
                </h1>

                <p className="text-gray-500 mt-2">
                  You have{" "}
                  <span className="font-semibold text-primary-600">
                    {numOfCartItems} {numOfCartItems === 1 ? "item" : "items"}
                  </span>{" "}
                  in your cart
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {products.map((product) => (
                  <CartItem key={product._id} info={product} />
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
                <Link
                  href={"/"}
                  className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-2"
                >
                  <span>←</span> Continue Shopping
                </Link>

                <button onClick={handleClearCart}
                className="group flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 transition-colors">
                  <FontAwesomeIcon
                    icon={faTrash}
                    className="text-xs group-hover:scale-110 transition-transform"
                  />
                  <span>Clear all items</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-1">
              <CartSummary
                totalCartPrice={totalCartPrice}
                numOfCartItems={numOfCartItems}
              ></CartSummary>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
