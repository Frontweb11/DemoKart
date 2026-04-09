import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { addItemAsync } from "../redux/cartSlice";
import { ShoppingCart } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/v1/products/${id}`,
        );
        if (res.data.success) {
          setProduct(res.data.product);
        } else {
          toast.error("Product not found");
          navigate("/products");
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to load product");
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleAddToCart = async (redirectToCheckout = false) => {
    if (!product) return;
    setAdding(true);
    try {
      await dispatch(addItemAsync(product)).unwrap();
      toast.success(`${product.productName} added to cart`, {
        position: "bottom-right",
        autoClose: 2000,
      });
      if (redirectToCheckout) {
        // Redirect to checkout page (or cart if checkout not ready)
        navigate("/checkout");
      }
    } catch (err) {
      toast.error(err || "Failed to add to cart", { position: "bottom-right" });
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) return null;

  const images =
    product.productImg && product.productImg.length > 0
      ? product.productImg
      : [];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-500">
          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-700">{product.productName}</span>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
            {/* Image Gallery */}
            <div>
              <div className="aspect-w-1 aspect-h-1 w-full bg-gray-100 rounded-lg overflow-hidden mb-4">
                {images.length > 0 ? (
                  <img
                    src={images[selectedImage].url}
                    alt={product.productName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No image available
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`w-20 h-20 rounded-md overflow-hidden border-2 ${
                        selectedImage === idx
                          ? "border-blue-500"
                          : "border-gray-200"
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={`Thumb ${idx}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {product.productName}
              </h1>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-sm text-gray-500">
                  {product.category}
                </span>
                {product.brand && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">
                      {product.brand}
                    </span>
                  </>
                )}
              </div>
              <div className="mt-4">
                <span className="text-3xl font-bold text-blue-600">
                  ${product.productPrice}
                </span>
              </div>
              <div className="mt-4">
                <p className="text-gray-700 leading-relaxed">
                  {product.productDesc}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="text-sm text-gray-600">
                  Stock:{" "}
                  {product.stock > 0
                    ? `${product.stock} available`
                    : "Out of stock"}
                </span>
              </div>
              <div className="mt-8 flex gap-4">
                <button
                  onClick={() => handleAddToCart(false)}
                  disabled={product.stock === 0 || adding}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                    product.stock > 0 && !adding
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  <ShoppingCart size={18} />{" "}
                  {adding ? "Adding..." : "Add to Cart"}
                </button>
                <button
                  onClick={() => handleAddToCart(true)}
                  disabled={product.stock === 0 || adding}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold transition ${
                    product.stock > 0 && !adding
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Buy Now
                </button>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Free shipping on orders over $50
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  30-day return policy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
