import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const OrderDetailPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get(
          `http://localhost:8000/api/v1/orders/${orderId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        if (res.data.success) setOrder(res.data.order);
        else toast.error("Order not found");
      } catch (err) {
        toast.error("Failed to load order");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <div className="p-8 text-center">Loading order...</div>;
  if (!order) return <div className="p-8 text-center">Order not found</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Details</h1>
        <p className="text-gray-500 mb-6">Order #{order._id.slice(-6)}</p>

        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          {/* Status */}
          <div>
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold ${
                order.status === "Delivered"
                  ? "bg-green-100 text-green-800"
                  : order.status === "Shipped"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.status}
            </span>
          </div>

          {/* Shipping Address */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Shipping Address</h2>
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>
              {order.shippingAddress.city}, {order.shippingAddress.zipCode}
            </p>
            <p>{order.shippingAddress.phone}</p>
          </div>

          {/* Items */}
          <div>
            <h2 className="text-lg font-semibold mb-2">Items</h2>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between border-b pb-2">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium">${item.price * item.quantity}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="text-right border-t pt-3">
            <p className="text-xl font-bold">Total: ${order.totalAmount}</p>
          </div>

          <Link
            to="/products"
            className="inline-block text-blue-600 hover:underline mt-4"
          >
            ← Back to Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
