"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Order } from "../types/orders.types";
import {
  faBox,
  faCalendarDays,
  faChevronDown,
  faChevronUp,
  faCircleCheck,
  faClock,
  faCreditCard,
  faHashtag,
  faLocationDot,
  faMapMarkerAlt,
  faMoneyBill,
  faPhone,
  faReceipt,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export default function OrderCard({ orderInfo }: { orderInfo: Order }) {
  const [isExpanded, setIsExpanded] = useState(false);

  function getStatus() {
    if (orderInfo.isDelivered) {
      return {
        label: "Delivered",
        icon: faCircleCheck,
        colors: {
          background: "bg-green-100",
          text: "text-green-600",
          border: "border-green-300",
        },
      };
    }

    if (orderInfo.isPaid) {
      return {
        label: "On the way",
        icon: faTruck,
        colors: {
          background: "bg-blue-100",
          text: "text-blue-600",
          border: "border-blue-300",
        },
      };
    }

    return {
      label: "Processing",
      icon: faClock,
      colors: {
        background: "bg-orange-100",
        text: "text-orange-600",
        border: "border-orange-300",
      },
    };
  }

  const status = getStatus();

  const itemCount = orderInfo.cartItems.reduce(
    (acc, el) => (acc += el.count),
    0,
  );
  return (
    <div className="bg-white rounded-2xl border transition-all duration-300 overflow-hidden border-gray-100 shadow-sm hover:shadow-lg">
      <div className="p-5 sm:p-6">
        <div className="flex gap-5">
          <div className="relative shrink-0">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-linear-to-br from-gray-50 to-white-border border-gray-100">
              {orderInfo.cartItems[0] && (
                <img
                  src={orderInfo.cartItems[0].product.imageCover}
                  alt=""
                  className="w-full h-full object-contain"
                ></img>
              )}
            </div>
            {orderInfo.cartItems.length > 1 && (
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center">
                +{orderInfo.cartItems.length - 1}
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <div
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${status.colors.background} rounded-lg mb-2`}
                >
                  <FontAwesomeIcon
                    icon={status.icon}
                    className={`text-xs ${status.colors.text}`}
                  />
                  <span
                    className={`text-xs font-semibold ${status.colors.text}`}
                  >
                    {status.label}
                  </span>
                </div>
                <h3>
                  <FontAwesomeIcon
                    icon={faHashtag}
                    className="text-xs text-gray-400"
                  />
                  {orderInfo.id}
                </h3>
              </div>

              <div
                className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${orderInfo.paymentMethodType === "card" ? "bg-pruple-100" : "bg-gray-100"}`}
              >
                <FontAwesomeIcon
                  icon={
                    orderInfo.paymentMethodType === "card"
                      ? faCreditCard
                      : faMoneyBill
                  }
                  className={
                    orderInfo.paymentMethodType === "card"
                      ? "text-purple-600"
                      : "text-gray-600"
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
              <span className="flex items-center gap-1.5">
                <FontAwesomeIcon
                  icon={faCalendarDays}
                  className="text-xs text-gray-400"
                />
                {new Date(orderInfo.createdAt).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>

              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span className="flex items-center gap-1.5">
                <FontAwesomeIcon
                  icon={faBox}
                  className="text-xs text-gray-400"
                />
                {itemCount} {itemCount > 1 ? "items" : "item"}
              </span>
              <span className="w-1 h-1 rounded-full bg-gray-300"></span>
              <span className="flex items-center gap-1.5">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-xs text-gray-400"
                />
                {orderInfo.shippingAddress.city}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-2xl font-bold text-gray-900">
                  {orderInfo.totalOrderPrice}
                </span>
                <span className="text-sm font-medium text-gray-400 ml-1">
                  EGP
                </span>
              </div>

              <button
                onClick={() => {
                  setIsExpanded(!isExpanded);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isExpanded ? "bg-primary-600 hover:bg-primary-700 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
              >
                <span>{isExpanded ? "Hide" : "Details"}</span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-xs transition-transform duration-200 ${isExpanded && "rotate-180"}`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50/50">
          <div className="p-5 sm:p-6">
            <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-primary-100 flex items-center justify-center">
                <FontAwesomeIcon
                  icon={faReceipt}
                  className="text-xs text-primary-600"
                />
              </div>
              Order Items
            </h4>
            <div className="space-y-3">
              {orderInfo.cartItems.map((item) => (
                <div
                  key={item._id}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100"
                >
                  <div className="w-16 h-16 rounded-xl bg-gray-50 p-2 shrink-0">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {item.product.title}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      <span className="font-medium text-gray-700">
                        {item.count}
                      </span>{" "}
                      x {item.price.toLocaleString()} EGP
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-lg font-bold text-gray-900">
                      {(item.count * item.price).toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-400">EGP</p>
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="bg-white p-4 flex flex-col gap-2 rounded-xl border border-gray-200">
                  <p className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg text-blue-600 bg-blue-200">
                      <FontAwesomeIcon icon={faLocationDot} />
                    </div>
                    <span className="text-gray-900 text-sm font-semibold">
                      Delivery Address
                    </span>
                  </p>
                  <p className="text-lg font-semibold text-gray-800">
                    {orderInfo.shippingAddress.city}
                  </p>
                  <p className="text-sm text-gray-500">
                    {orderInfo.shippingAddress.details}
                  </p>
                  <p className="text-gray-500 flex items-center gap-2">
                    <FontAwesomeIcon icon={faPhone} />
                    {orderInfo.shippingAddress.phone}
                  </p>
                </div>

                <div className="bg-amber-100/80 p-4 flex flex-col gap-2 border border-gray-200 rounded-xl">
                  <p className="flex items-center gap-2">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg text-white bg-amber-500">
                      <FontAwesomeIcon icon={faClock} />
                    </div>
                    <span className="text-gray-900 text-sm font-semibold">
                      Delivery Address
                    </span>
                  </p>
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{orderInfo.totalOrderPrice} EGP</span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      {/* shippingPrice returns 0 from backend */}
                      {orderInfo.totalOrderPrice > 500 ? "FREE" : 100}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-t-gray-300/70 py-2">
                    <span className="text-lg font-semibold text-gray-900">
                      Total
                    </span>
                    <span className="text-lg font-semibold text-gray-900">
                      {/* shippingPrice returns 0 from backend */}
                      {orderInfo.totalOrderPrice < 500 ? 100 + orderInfo.taxPrice + orderInfo.totalOrderPrice : orderInfo.taxPrice + orderInfo.totalOrderPrice}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
