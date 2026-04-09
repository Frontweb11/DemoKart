import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItemAsync } from "../redux/cartSlice";
import { toast } from "react-toastify";
import { ShoppingCart, Eye } from "lucide-react";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = async () => {
    try {
      await dispatch(addItemAsync(product)).unwrap();
      toast.success(`${product.productName} added to cart`, {
        position: "bottom-right",
        autoClose: 2000,
      });
    } catch (err) {
      toast.error(err || "Failed to add to cart", { position: "bottom-right" });
    }
  };

  const firstImage =
    product.productImg?.[0]?.url ||
    "https://via.placeholder.com/300?text=No+Image";

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      <Link
        to={`/products/${product._id}`}
        className="block relative overflow-hidden bg-gray-100 aspect-square"
      >
        <img
          src={firstImage}
          alt={product.productName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <Eye className="text-white" size={24} />
        </div>
      </Link>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <Link to={`/products/${product._id}`}>
              <h3 className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-1">
                {product.productName}
              </h3>
            </Link>
            <p className="text-xs text-gray-400 mt-1">{product.category}</p>
          </div>
          <span className="text-lg font-bold text-blue-600">
            ${product.productPrice}
          </span>
        </div>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">
          {product.productDesc}
        </p>
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium text-sm"
        >
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
