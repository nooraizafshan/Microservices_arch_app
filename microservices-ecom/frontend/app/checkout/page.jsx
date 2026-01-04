'use client'
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAppContext } from "@/context/AppContext";
import { orderAPI, cartAPI } from "@/lib/api";
import toast from "react-hot-toast";

const Checkout = () => {
  const router = useRouter();
  const { user, products, cartItems, getCartAmount, currency, fetchCart } = useAppContext();
  const [address, setAddress] = useState({
    fullName: "",
    area: "",
    city: "",
    state: "",
    phoneNumber: "",
  });
  const [loading, setLoading] = useState(false);

  if (!user) {
    router.push("/login");
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Prepare order items
      const items = Object.keys(cartItems)
        .filter(itemId => cartItems[itemId] > 0)
        .map(itemId => {
          const product = products.find(p => (p._id || p.id) === itemId);
          return {
            product: product._id || product.id,
            quantity: cartItems[itemId],
          };
        });

      const orderData = {
        userId: user._id || user.id,
        items,
        address,
        amount: getCartAmount(),
        paymentMethod: "Direct",
        status: "Pending",
      };

      const result = await orderAPI.create(orderData);
      
      if (result.success) {
        // Clear cart
        await cartAPI.clear(user._id || user.id);
        await fetchCart(user._id || user.id);
        toast.success("Order placed successfully!");
        router.push("/order-placed");
      } else {
        toast.error(result.message || "Failed to place order");
      }
    } catch (error) {
      toast.error("An error occurred while placing order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32 py-10">
        <h2 className="text-2xl font-bold mb-6">Checkout</h2>
        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-medium mb-4">Shipping Address</h3>
              <div>
                <label className="block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block mb-2">Area/Street</label>
                <input
                  type="text"
                  required
                  value={address.area}
                  onChange={(e) => setAddress({ ...address, area: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block mb-2">City</label>
                  <input
                    type="text"
                    required
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <label className="block mb-2">State</label>
                  <input
                    type="text"
                    required
                    value={address.state}
                    onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={address.phoneNumber}
                  onChange={(e) => setAddress({ ...address, phoneNumber: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition disabled:bg-gray-400"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>
          <div className="w-full md:w-96 border border-gray-500/30 rounded-lg p-6 h-fit">
            <h3 className="text-xl font-medium mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {Object.keys(cartItems).map((itemId) => {
                const product = products.find(p => (p._id || p.id) === itemId);
                if (!product || cartItems[itemId] <= 0) return null;
                return (
                  <div key={itemId} className="flex justify-between text-sm">
                    <span>{product.name} x {cartItems[itemId]}</span>
                    <span>{currency}{(product.offerPrice || product.price) * cartItems[itemId]}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>{currency}{getCartAmount()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Checkout;

