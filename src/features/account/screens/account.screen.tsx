"use client";

import { useAppSelector } from "@/src/store/store";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faShieldHalved,
  faEdit,
  faLock,
  faShoppingBag,
  faHeart,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useWishlist } from "../../wishlist/hooks/useWishlist";
import { useCart } from "../../cart/hooks/useCart";

export default function AccountScreen() {
  useCart();
  useWishlist();

  const router = useRouter();
  const { isAuthenticated, userInfo } = useAppSelector((state) => state.auth);
  
  const cartInfo = useAppSelector((state) => state.cart);
  const wishlistInfo = useAppSelector((state) => state.wishlist);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !userInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="py-10 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="h-8 w-1.5 bg-linear-to-b from-primary-500 to-primary-700 rounded-full"></div>
          <h1 className="text-3xl font-bold text-gray-800">My Account</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">
                  Profile Information
                </h2>
                <button className="btn bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200 px-4 py-2 flex items-center gap-2">
                  <FontAwesomeIcon icon={faEdit} />
                  <span>Edit Profile</span>
                </button>
              </div>

              <div className="space-y-6">
                {/* Name */}
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                    <FontAwesomeIcon icon={faUser} className="text-lg" />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm text-gray-500 font-medium">
                      Full Name
                    </label>
                    <p className="text-gray-800 text-lg font-semibold">
                      {userInfo.name}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                    <FontAwesomeIcon icon={faEnvelope} className="text-lg" />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm text-gray-500 font-medium">
                      Email Address
                    </label>
                    <p className="text-gray-800 text-lg">
                      {userInfo.email || "No email provided"}
                    </p>
                  </div>
                </div>

                {/* Role */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                    <FontAwesomeIcon
                      icon={faShieldHalved}
                      className="text-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-sm text-gray-500 font-medium">
                      Account Type
                    </label>
                    <p className="text-gray-800 text-lg capitalize">
                      {userInfo.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Account Settings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button className="btn bg-white border-2 border-gray-200 hover:border-primary-500 hover:text-primary-500 transition-all duration-200 p-4 flex items-center gap-3 justify-center">
                  <FontAwesomeIcon icon={faLock} />
                  <span>Change Password</span>
                </button>
                <button className="btn bg-white border-2 border-gray-200 hover:border-primary-500 hover:text-primary-500 transition-all duration-200 p-4 flex items-center gap-3 justify-center">
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                  <span>Manage Addresses</span>
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links Sidebar */}
          <div className="space-y-6">
            {/* Orders Card */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-primary-600">
                  <FontAwesomeIcon icon={faShoppingBag} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  My Orders
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                Track your orders and view order history
              </p>
              <Link
                href="/orders"
                className="btn bg-primary-600 text-white hover:bg-primary-700 transition-colors duration-200 w-full flex items-center justify-center gap-2"
              >
                View Orders
              </Link>
            </div>

            {/* Wishlist Card */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                  <FontAwesomeIcon icon={faHeart} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  My Wishlist
                </h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                View and manage your saved items
              </p>
              <Link
                href="/wishlist"
                className="btn bg-white border-2 border-gray-200 hover:border-red-500 hover:text-red-500 transition-all duration-200 w-full flex items-center justify-center gap-2"
              >
                View Wishlist
              </Link>
            </div>

            {/* Account Stats */}
            <div className="bg-linear-to-br from-primary-500 to-primary-700 rounded-xl shadow-sm p-6 text-white">
              <h3 className="text-lg font-semibold mb-4">Account Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-primary-100">Cart Items</span>
                  <span className="font-semibold">
                    {cartInfo.numOfCartItems}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-primary-100">Wishlist Items</span>
                  <span className="font-semibold">{wishlistInfo.count}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
