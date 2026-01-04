'use client'
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminAPI } from "@/lib/api";
import Loading from "@/components/Loading";
import toast from "react-hot-toast";

const AdminDashboard = () => {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      router.push('/admin/login');
      return;
    }

    const fetchData = async () => {
      try {
        const [ordersData, statsData] = await Promise.all([
          adminAPI.getOrders(),
          adminAPI.getStats(),
        ]);

        if (ordersData.success) {
          setOrders(ordersData.orders || []);
        }
        if (statsData.success) {
          setStats(statsData);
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
    localStorage.removeItem('adminToken');
    localStorage.removeItem('isAdmin');
    router.push('/admin/login');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen px-6 md:px-16 lg:px-32 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-600 text-white rounded-lg"
        >
          Logout
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-gray-600 mb-2">Total Orders</h3>
            <p className="text-3xl font-bold">{stats.totalOrders || 0}</p>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-gray-600 mb-2">Total Revenue</h3>
            <p className="text-3xl font-bold">₹{stats.totalRevenue || 0}</p>
          </div>
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-gray-600 mb-2">Total Products</h3>
            <p className="text-3xl font-bold">{stats.totalProducts || 0}</p>
          </div>
        </div>
      )}

      <div className="bg-white border rounded-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Orders</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Order ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-b">
                  <td className="p-4">{order._id.slice(-8)}</td>
                  <td className="p-4">{order.address?.fullName || 'N/A'}</td>
                  <td className="p-4">₹{order.amount}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

