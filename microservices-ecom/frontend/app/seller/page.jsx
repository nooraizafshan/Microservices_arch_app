'use client'
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { sellerAPI } from "@/lib/api";
import Loading from "@/components/Loading";
import toast from "react-hot-toast";

const SellerDashboard = () => {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('sellerToken');
    if (!token) {
      router.push('/seller/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [ordersData, productsData] = await Promise.all([
          sellerAPI.getOrders(),
          sellerAPI.getProducts(),
        ]);

        if (ordersData.success) {
          setOrders(ordersData.orders || []);
        }
        if (productsData.success) {
          setProducts(productsData.products || []);
        }
      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('sellerToken');
    localStorage.removeItem('isSeller');
    router.push('/seller/login');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen px-6 md:px-16 lg:px-32 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Seller Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-gray-600 mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">{orders.length}</p>
        </div>
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-gray-600 mb-2">Total Products</h3>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Order ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b">
                  <td className="p-4">{order._id.slice(-8)}</td>
                  <td className="p-4">{order.address?.fullName || 'N/A'}</td>
                  <td className="p-4">₹{order.amount}</td>
                  <td className="p-4">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">My Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <div key={product._id} className="border rounded-lg p-4">
              <h3 className="font-medium">{product.name}</h3>
              <p className="text-sm text-gray-600">₹{product.offerPrice || product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;

