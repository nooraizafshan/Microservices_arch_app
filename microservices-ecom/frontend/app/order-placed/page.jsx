'use client'
import React from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const OrderPlaced = () => {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen px-6">
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-6">Thank you for your purchase. Your order has been placed.</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => router.push("/my-orders")}
              className="px-6 py-2 bg-orange-600 text-white rounded-lg"
            >
              View Orders
            </button>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-2 border rounded-lg"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderPlaced;

