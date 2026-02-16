"use client";

import { useAppSelector } from "@/src/store/store";
import { faHeart, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import WishlistItem from "../components/WishlistItem";

export default function WishlistScreen() {
  const wishlistInfo = useAppSelector((state) => state.wishlist);
  const { data } = wishlistInfo;
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href={"/"} className="hover:text-primary-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-800 font-medium">Wishlist</span>
          </nav>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-800">
                <span className="bg-linear-to-r from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faHeart} />
                </span>
                Wishlist
              </h1>

              <p className="text-gray-500 mt-2">
                You have{" "}
                <span className="font-semibold text-primary-600">
                  {wishlistInfo.count}{" "}
                  {wishlistInfo.count === 1 ? "item" : "items"}
                </span>{" "}
                in your wishlist
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {data.map((product) => (
                <WishlistItem key={product._id} info={product} />
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
              <Link
                href={"/"}
                className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-2"
              >
                <span>←</span> Continue Shopping
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1"></div>
        </div>
      </div>
    </div>
  );
}
