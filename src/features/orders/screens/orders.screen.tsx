"use client";

import {
  faBox,
  faBoxOpen,
  faShoppingBag,
  faShoppingBasket,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { getUserOrders } from "../server/orders.actions";
import OrderCard from "../components/OrderCard";
import { useAppSelector } from "@/src/store/store";
import { useEffect, useState } from "react";
import { OrderResponse } from "../types/orders.types";

export default function OrdersScreen() {
  const { userInfo } = useAppSelector((state) => state.auth);
  const [orders, setOrders] = useState<null | OrderResponse>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await getUserOrders({ id: userInfo?.id });
      setOrders(response);
      console.log(response);
    };

    fetchOrders();
  }, []);

  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-sm text-center">
          <div className="w-24 h-24 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <FontAwesomeIcon
              icon={faBoxOpen}
              className="text-4xl text-gray-400"
            />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            No orders yet
          </h2>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            When you place orders, they'll appear here
            <br />
            so you can track them
          </p>
          <Link
            href={"/"}
            className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3.5 px-4 rounded-xl"
          >
            <FontAwesomeIcon icon={faShoppingBag} />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link
            href={"/"}
            className="hover:text-primary-600 transition-colors duration-200"
          >
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <FontAwesomeIcon icon={faBox} className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Track and manage your {orders.length}{" "}
                {orders.length === 1 ? "order" : "orders"}
              </p>
            </div>
          </div>

          <Link href={"/"}>
            <span className="text-primary-600 flex gap-2 hover:text-primary-700 items-center">
              <FontAwesomeIcon icon={faShoppingBasket} />
              Continue Shopping
            </span>
          </Link>
        </div>
      </div>
      <div className="space-y-4">
        {orders.map((order) => (
          <OrderCard key={order._id} orderInfo={order}></OrderCard>
        ))}
      </div>
    </div>
  );
}
