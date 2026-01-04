"use client";
import React from "react";
import { useAppContext } from "@/context/AppContext";
import { useRouter } from "next/navigation";

const OrderSummary = () => {
  const { getCartAmount, getCartCount, currency, user } = useAppContext();
  const router = useRouter();

  const handleCheckout = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    router.push("/checkout");
  };

  return (
    <div className="w-full md:w-96 border border-gray-500/30 rounded-lg p-6 h-fit">
      <p className="text-xl font-medium mb-6">Order Summary</p>
      <div className="space-y-4">
        <div className="flex justify-between text-gray-600">
          <p>Subtotal ({getCartCount()} items)</p>
          <p>{currency}{getCartAmount()}</p>
        </div>
        <div className="flex justify-between text-gray-600">
          <p>Shipping</p>
          <p>Free</p>
        </div>
        <div className="border-t border-gray-500/30 pt-4">
          <div className="flex justify-between font-medium text-lg">
            <p>Total</p>
            <p>{currency}{getCartAmount()}</p>
          </div>
        </div>
        <button
          onClick={handleCheckout}
          disabled={getCartCount() === 0}
          className="w-full py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;

