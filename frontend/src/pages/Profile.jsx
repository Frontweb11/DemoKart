import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom"; // ✅ import Link
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/userSlice";

const DEFAULT_AVATAR =
  "https://api.dicebear.com/9.x/adventurer/svg?seed=default";

const avatarOptions = [
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Kitty",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Bear",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Chloe",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Sophie",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Leo",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Milo",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Luna",
  "https://api.dicebear.com/9.x/adventurer/svg?seed=Oliver",
];

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const { user: reduxUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [updateUser, setUpdateUser] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phoneNo: "",
    address: "",
    city: "",
    zipCode: "",
    profilePic: DEFAULT_AVATAR,
  });

  const [selectedAvatar, setSelectedAvatar] = useState(DEFAULT_AVATAR);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [orders, setOrders] = useState([]);

  // Load user data from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUpdateUser({
        firstname: storedUser.firstname || "",
        lastname: storedUser.lastname || "",
        email: storedUser.email || "",
        phoneNo: storedUser.phoneNo || "",
        address: storedUser.address || "",
        city: storedUser.city || "",
        zipCode: storedUser.zipCode || "",
        profilePic: storedUser.profilePic || DEFAULT_AVATAR,
      });
      setSelectedAvatar(storedUser.profilePic || DEFAULT_AVATAR);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateUser({ ...updateUser, [name]: value });
  };

  const handleAvatarSelect = (url) => {
    setSelectedAvatar(url);
    setUpdateUser({ ...updateUser, profilePic: url });
    setShowAvatarModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const accessToken = localStorage.getItem("accessToken");
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const userId = storedUser?._id;

    if (!accessToken || !userId) {
      toast.error("Please login again", {
        position: "bottom-right",
        autoClose: 5000,
      });
      navigate("/login");
      return;
    }

    try {
      const res = await axios.put(
        `http://localhost:8000/api/v1/users/update/${userId}`,
        {
          firstname: updateUser.firstname,
          lastname: updateUser.lastname,
          phoneNo: updateUser.phoneNo,
          address: updateUser.address,
          city: updateUser.city,
          zipCode: updateUser.zipCode,
          profilePic: updateUser.profilePic,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        toast.success("Profile updated successfully!", {
          position: "bottom-right",
          autoClose: 5000,
        });
        dispatch(setUser(res.data.user));
        localStorage.setItem("user", JSON.stringify(res.data.user));
      } else {
        toast.error(res.data.message || "Failed to update profile", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }
    } catch (error) {
      console.error("Update error:", error);
      toast.error(error.response?.data?.message || "Update failed", {
        position: "bottom-right",
        autoClose: 5000,
      });
    }
  };

  // Fetch orders – admin sees all, normal user sees only their own
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const isAdmin = storedUser?.role === "admin";

      const url = isAdmin
        ? "http://localhost:8000/api/v1/orders/admin/all-orders"
        : "http://localhost:8000/api/v1/orders/my-orders";

      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success && response.data.orders) {
        const mappedOrders = response.data.orders.map((order) => ({
          id: order._id,
          total: `$${order.totalAmount}`,
          status: order.status,
          date: new Date(order.createdAt).toLocaleDateString(),
        }));
        setOrders(mappedOrders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      setOrders([]);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      case "Processing":
        return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "Shipped":
        return "bg-sky-500/20 text-sky-300 border-sky-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  // Get current user role for admin button
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const isAdmin = currentUser?.role === "admin";

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-900 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <div className="backdrop-blur-xl bg-blue-950/30 rounded-2xl shadow-2xl border border-blue-400/20 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600/50 to-indigo-600/50 px-6 py-5 border-b border-blue-400/20">
            <h1 className="text-2xl font-bold text-white">My Account</h1>
            <p className="text-blue-200/70 text-sm mt-1">
              Manage your profile and orders
            </p>
          </div>

          <div className="flex border-b border-blue-400/20">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-1 py-3 font-semibold text-sm transition-all duration-300 ${
                activeTab === "profile"
                  ? "bg-white/10 text-white border-b-2 border-blue-400"
                  : "text-blue-200/70 hover:text-white hover:bg-white/5"
              }`}
            >
              📝 Profile
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 py-3 font-semibold text-sm transition-all duration-300 ${
                activeTab === "orders"
                  ? "bg-white/10 text-white border-b-2 border-blue-400"
                  : "text-blue-200/70 hover:text-white hover:bg-white/5"
              }`}
            >
              📦 Orders
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === "profile" && (
              <form onSubmit={handleSubmit}>
                {/* ... profile form content (unchanged) ... */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Avatar */}
                  <div className="flex flex-col items-center md:col-span-2 mb-4">
                    <div
                      className="relative w-28 h-28 group cursor-pointer"
                      onClick={() => setShowAvatarModal(true)}
                    >
                      <img
                        src={selectedAvatar || DEFAULT_AVATAR}
                        alt="Avatar"
                        className="w-full h-full rounded-full object-cover border-2 border-blue-400 hover:opacity-80 transition"
                      />
                      <div className="absolute inset-0 rounded-full bg-blue-900/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="text-white text-xs font-medium">
                          Change
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-blue-200/60">
                      Click on avatar to change
                    </p>
                  </div>

                  {/* Avatar Selection Modal */}
                  {showAvatarModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
                      <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-2xl p-6 max-w-md w-full mx-4 border border-blue-400/30 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4">
                          Choose your avatar
                        </h3>
                        <div className="grid grid-cols-4 gap-3 max-h-96 overflow-y-auto">
                          {avatarOptions.map((url, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleAvatarSelect(url)}
                              className={`w-16 h-16 rounded-full overflow-hidden border-2 transition-all ${selectedAvatar === url ? "border-blue-400 scale-105" : "border-transparent hover:scale-105"}`}
                            >
                              <img
                                src={url || DEFAULT_AVATAR}
                                alt={`Avatar ${idx}`}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                        <div className="flex justify-end mt-6">
                          <button
                            type="button"
                            onClick={() => setShowAvatarModal(false)}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* First Name */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      First Name
                    </label>
                    <input
                      name="firstname"
                      value={updateUser.firstname}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="Enter first name"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      Last Name
                    </label>
                    <input
                      name="lastname"
                      value={updateUser.lastname}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="Enter last name"
                    />
                  </div>

                  {/* Email */}
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-blue-200/80">
                      Email Address
                    </label>
                    <input
                      value={updateUser.email}
                      disabled
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white/50 cursor-not-allowed"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      Phone Number
                    </label>
                    <input
                      name="phoneNo"
                      value={updateUser.phoneNo}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="+1 234 567 8900"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      Street Address
                    </label>
                    <input
                      name="address"
                      value={updateUser.address}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="123 Main St"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      City
                    </label>
                    <input
                      name="city"
                      value={updateUser.city}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="New York"
                    />
                  </div>

                  {/* Zip Code */}
                  <div>
                    <label className="text-sm font-medium text-blue-200/80">
                      Zip Code
                    </label>
                    <input
                      name="zipCode"
                      value={updateUser.zipCode}
                      onChange={handleChange}
                      className="w-full bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-lg px-4 py-2.5 mt-1.5 text-white placeholder-blue-200/30 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/20 transition"
                      placeholder="10001"
                    />
                  </div>

                  {/* Update Button */}
                  <div className="md:col-span-2 flex justify-center mt-6">
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-2.5 rounded-lg text-sm font-semibold hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/25 backdrop-blur-sm"
                    >
                      💾 Update Profile
                    </button>
                  </div>
                </div>
              </form>
            )}

            {activeTab === "orders" && (
              <div className="space-y-3">
                {/* ✅ Admin button to manage all orders */}
                {isAdmin && (
                  <div className="flex justify-end mb-4">
                    <Link
                      to="/admin/orders"
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                    >
                      📋 Manage All Orders (Admin)
                    </Link>
                  </div>
                )}

                {orders.length > 0 ? (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      className="group bg-white/5 backdrop-blur-sm border border-blue-400/20 rounded-xl p-5 hover:bg-white/10 transition-all duration-300 hover:border-blue-400/40"
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                              <span className="text-blue-300 text-lg">📦</span>
                            </div>
                            <p className="font-semibold text-white">
                              Order #{order.id}
                            </p>
                          </div>
                          <div className="space-y-1 ml-14">
                            <p className="text-blue-200/70 text-sm">
                              Total:{" "}
                              <span className="text-white font-medium">
                                {order.total}
                              </span>
                            </p>
                            <p className="text-blue-200/70 text-sm">
                              Date:{" "}
                              <span className="text-blue-200/90">
                                {order.date}
                              </span>
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${getStatusColor(order.status)}`}
                          >
                            {order.status === "Delivered" ? "✓ " : "⏳ "}
                            {order.status}
                          </span>
                          {/* ✅ View Details link to order details page */}
                          <Link
                            to={`/orders/${order.id}`}
                            className="text-blue-400 text-sm hover:text-blue-300 transition"
                          >
                            View Details →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-blue-200/60 py-8">
                    No orders found
                  </div>
                )}
                {orders.length > 0 && (
                  <div className="mt-6 p-5 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 backdrop-blur-sm rounded-xl border border-blue-400/20">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-blue-200/70 text-sm">Total Orders</p>
                        <p className="text-white text-2xl font-bold">
                          {orders.length}
                        </p>
                      </div>
                      <div className="h-8 w-px bg-blue-400/30"></div>
                      <div>
                        <p className="text-blue-200/70 text-sm">Total Spent</p>
                        <p className="text-white text-2xl font-bold">
                          $
                          {orders.reduce(
                            (sum, order) =>
                              sum + parseFloat(order.total.replace("$", "")),
                            0,
                          )}
                        </p>
                      </div>
                      <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <span className="text-blue-300 text-xl">💰</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
