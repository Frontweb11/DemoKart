import React, { useEffect } from "react"; // add useEffect
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Signup from "./pages/Singup";
import Login from "./pages/login";
import Verify from "./pages/Verify";
import VerifyEmail from "./pages/VerifyEmail";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/Footer";
import ProfilePage from "./pages/Profile";
import ProductsPage from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import AddProductPage from "./pages/AddProductPage";
import MyProductsPage from "./pages/MyProductsPage";
import EditProductPage from "./pages/EditProductPage";
import CartPage from "./pages/CartPage";
import { useDispatch } from "react-redux";
import { fetchCart } from "./redux/cartSlice";
import CheckoutPage from "./pages/CheckoutPage";
import OrdersPage from "./pages/OrdersPage";
import OrderDetailPage from "./pages/OrderDetailPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!accessToken || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Optional: Redirect if already logged in (for login/signup pages)
const PublicRoute = ({ children }) => {
  const accessToken = localStorage.getItem("accessToken");
  const user = JSON.parse(localStorage.getItem("user"));

  if (accessToken && user) {
    return <Navigate to={`/profile/${user._id}`} replace />;
  }

  return children;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar />
        <Home />
      </>
    ),
  },
  {
    path: "/signup",
    element: (
      <PublicRoute>
        <Signup />
      </PublicRoute>
    ),
  },
  {
    path: "/login",
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: "/verify-email",
    element: <Verify />,
  },
  {
    path: "/Verify",
    element: <Verify />,
  },
  {
    path: "/Verify/:token",
    element: <VerifyEmail />,
  },
  {
    path: "/profile/:userId",
    element: (
      <ProtectedRoute>
        <Navbar />
        <ProfilePage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/products",
    element: (
      <>
        <Navbar />
        <ProductsPage />
        <Footer />
      </>
    ),
  },
  {
    path: "/products/:id",
    element: (
      <>
        <Navbar />
        <ProductDetail />
        <Footer />
      </>
    ),
  },
  {
    path: "/add-product",
    element: (
      <ProtectedRoute>
        <Navbar />
        <AddProductPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/my-products",
    element: (
      <ProtectedRoute>
        <Navbar />
        <MyProductsPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/edit-product/:id",
    element: (
      <ProtectedRoute>
        <Navbar />
        <EditProductPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/cart",
    element: (
      <>
        <Navbar />
        <CartPage />
        <Footer />
      </>
    ),
  },
  {
    path: "/checkout",
    element: (
      <ProtectedRoute>
        <Navbar />
        <CheckoutPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/orders",
    element: (
      <ProtectedRoute>
        <Navbar />
        <OrdersPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/orders/:orderId",
    element: (
      <ProtectedRoute>
        <Navbar />
        <OrderDetailPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/orders",
    element: (
      <ProtectedRoute>
        <Navbar />
        <AdminOrdersPage />
        <Footer />
      </ProtectedRoute>
    ),
  },
]);

const App = () => {
  const dispatch = useDispatch();
  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (token) {
      dispatch(fetchCart());
    }
  }, [token, dispatch]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer
        position="bottom-right"
        autoClose={6000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
      />
    </>
  );
};

export default App;
