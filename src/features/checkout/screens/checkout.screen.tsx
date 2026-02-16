"use client";

import {
  faArrowLeft,
  faBox,
  faReceipt,
  faShieldAlt,
  faShoppingBag,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  shippingAddressSchema,
  shippingAddressValues,
} from "../schemas/checkout.schemas";
import ShippingForm from "../components/ShippingForm";
import PaymentMethods from "../components/PaymentMethods";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/src/store/store";
import { createCashOrder, createOnlineOrder } from "../server/checkout.actions";
import { useCart } from "../../cart/hooks/useCart";
import { toast } from "react-toastify";
import { clearCart } from "../../cart/store/cart.slice";

export default function CheckoutScreen() {
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  const { cartId, isLoading, numOfCartItems, products, totalCartPrice } =
    useAppSelector((state) => state.cart);

  const { refreshCart } = useCart();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },

    resolver: zodResolver(shippingAddressSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<shippingAddressValues> = async (values) => {
    try {
      if (!cartId) {
        return;
      }
      if (paymentMethod === "cash") {
        const response = await createCashOrder({
          cartId,
          shippingAddress: values,
        });
        toast.success("Order successfully made");
        reset();
        await refreshCart();
        console.log(response);
      } else {
        const response = await createOnlineOrder({
          cartId,
          shippingAddress: values,
          url: window.location.origin,
        });
        toast.success("Order successfully made");
        reset();
        dispatch(clearCart());
        await refreshCart();
        console.log(response);
        if (response.status === "success") {
          toast.loading("Redirecting to payment gateway...");
          setTimeout(() => {
            location.href = response.session.url;
          }, 3000);
        }
      }
    } catch (error) {
      throw error;
    }
  };
  return (
    <div className="bg-linear-to-b from-gray-50 to-white min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link
              href={"/"}
              className="hover:text-primary-600 transition-colors"
            >
              Home
            </Link>
            <span className="text-gray-300"></span>
            <Link
              className="hover:text-primary-600 transition-colors"
              href={"/cart"}
            >
              Cart
            </Link>
            <span className="text-gray-300"></span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-linear-to-br from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
                  <FontAwesomeIcon icon={faReceipt} />
                </span>
                Complete Your Order
              </h1>
              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>
            <Link
              href={"/cart"}
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to Cart
            </Link>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <ShippingForm register={register} errors={errors}></ShippingForm>
              <PaymentMethods
                selectedMethod={paymentMethod}
                changeMethod={setPaymentMethod}
              ></PaymentMethods>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm stick top-4">
                <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <FontAwesomeIcon icon={faShoppingBag} />
                    Order Summary
                  </h2>
                  <p className="text-primary-100 text-sm mt-1">
                    {numOfCartItems} {numOfCartItems === 1 ? "item" : "items"}
                  </p>
                </div>

                <div className="p-5">
                  <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                    {products.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                          <img
                            src={item.product.imageCover}
                            alt={item.product.title}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.product.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {item.count} × {item.price} EGP
                          </p>
                        </div>
                        <div className="text-sm font-semibold text-gray-900">
                          {(item.count * item.price).toLocaleString()} EGP
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="border-gray-100 my-4" />

                  <div className="space-y-3">
                    <div className="flex justify-between text-gray-600">
                      <span className="flex items-center gap-2">
                        <FontAwesomeIcon
                          icon={faTruck}
                          className="text-gray-400"
                        />
                        Shipping
                      </span>
                    {/* shippingPrice returns 0 from backend */}
                      {totalCartPrice > 500 ? (
                        <span className="text-green-600 font-semibold">
                          FREE
                        </span>
                      ) : (
                        <span className="font-medium">100 EGP</span>
                      )}
                    </div>

                    <hr className="border-gray-100" />

                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">
                        Total
                      </span>

                      <div className="text-right">
                        <span className="text-2xl font-bold font-primary-600">
                          {/* shippingPrice returns 0 from backend */}
                          {totalCartPrice > 500
                            ? totalCartPrice
                            : totalCartPrice + 100}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">EGP</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-6 bg-linear-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-medium hover:from-primary-500 hover:to-primary-600 transition-colors duration-200"
                  >
                    <>
                      <FontAwesomeIcon icon={faShieldAlt} />
                      Proceed to Payment
                    </>
                  </button>

                  <div className="flex items-center justify-center gap-4 mt-4 py-3 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <FontAwesomeIcon
                        icon={faShieldAlt}
                        className="text-green-500"
                      />
                      <span>Secure</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <FontAwesomeIcon
                        icon={faTruck}
                        className="text-blue-500"
                      />
                      <span>Fast Delivery</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <FontAwesomeIcon
                        icon={faBox}
                        className="text-orange-500"
                      />
                      <span>Easy Returns</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
