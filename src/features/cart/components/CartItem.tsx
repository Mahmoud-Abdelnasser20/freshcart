import {
  faCheck,
  faMinus,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { CartItem as CartItemType } from "../types/cart.types";
import Swal from "sweetalert2";
import {
  removeProductFromCart,
  updateProductQuantity,
} from "../server/cart.actions";
import { toast } from "react-toastify";
import { useCart } from "../hooks/useCart";
import { useState } from "react";

export default function CartItem({ info }: { info: CartItemType }) {
  const { _id, count, price, product } = info;
  const { category, imageCover, quantity, title, id } = product;
  const { refreshCart } = useCart();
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
      const response = await removeProductFromCart(id);
      toast.success("Product removed from cart");
      await refreshCart();
    }
  };

  const handleUpdate = async (newCount: number) => {
    if (newCount < 1) {
      return;
    } else if(newCount > quantity){
      return;
    }
    try {
      const response = await updateProductQuantity(id, newCount);
      await refreshCart();
    } catch (error) {
      throw error;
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
                  {price} EGP
                </span>
                <span className="text-xs text-gray-400">per unit</span>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center">
                <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
                  <button
                    onClick={() => {
                      handleUpdate(count - 1);
                    }}
                    aria-label="Decrease quantity"
                    className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors duration-200"
                  >
                    <FontAwesomeIcon icon={faMinus} className="text-xs" />
                  </button>

                  <span className="w-12 text-center font-bold text-gray-900">
                    {count}
                  </span>

                  <button
                    onClick={() => {
                      handleUpdate(count + 1);
                    }}
                    aria-label="Increase quantity"
                    className="h-8 w-8 rounded-lg bg-primary-600 text-white shadow-sm shadow-primary-600/30 flex items-center justify-center hover:bg-primary-600/90 transition-colors duration-200"
                  >
                    <FontAwesomeIcon icon={faPlus} className="text-xs" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-0.5">Total</p>
                  <p className="text-xl font-bold text-gray-800">
                    {price * count}{" "}
                    <span className="text-sm font-medium text-gray-400">
                      EGP
                    </span>
                  </p>
                </div>

                <button
                  onClick={handleRemove}
                  title="Remove item"
                  aria-label="Remove from cart"
                  className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={faTrash} className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
