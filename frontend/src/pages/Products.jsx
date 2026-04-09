import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";
import SidebarFilter from "../components/SidebarFilter";

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // category is now an array (to support multi‑select)
  const [filters, setFilters] = useState({
    category: [],
    minPrice: undefined,
    maxPrice: undefined,
  });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = {
        page: currentPage,
        limit: 12,
        search: search || undefined,
        // convert category array to comma‑separated string
        category: filters.category.length
          ? filters.category.join(",")
          : undefined,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
      };
      const res = await axios.get("http://localhost:8000/api/v1/products/all", {
        params,
      });
      if (res.data.success) {
        setProducts(res.data.products);
        setTotalPages(res.data.totalPages);
        setTotalProducts(res.data.total);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, search, filters]);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
    setShowMobileFilter(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Shop Collection</h1>
          <p className="text-blue-100">
            Discover quality products at unbeatable prices
          </p>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <form onSubmit={handleSearch} className="relative w-full sm:w-96">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
          </form>
          <button
            onClick={() => setShowMobileFilter(!showMobileFilter)}
            className="sm:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl"
          >
            ⚙️ Filters
          </button>
          <div className="text-sm text-gray-500">
            {totalProducts} products found
          </div>
        </div>

        {/* Main content */}
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Desktop sidebar */}
          <div className="hidden sm:block w-64 flex-shrink-0">
            <SidebarFilter
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </div>

          {/* Mobile filter drawer */}
          {showMobileFilter && (
            <div
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm sm:hidden"
              onClick={() => setShowMobileFilter(false)}
            >
              <div
                className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl p-5 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-bold text-lg">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilter(false)}
                    className="text-gray-500"
                  >
                    ✕
                  </button>
                </div>
                <SidebarFilter
                  filters={filters}
                  onFilterChange={handleFilterChange}
                />
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-sm">
                <p className="text-gray-500 text-lg">No products found.</p>
                <button
                  onClick={() => {
                    setSearch("");
                    handleFilterChange({
                      category: [],
                      minPrice: undefined,
                      maxPrice: undefined,
                    });
                  }}
                  className="mt-3 text-blue-600 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center mt-10 gap-2">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
                    >
                      Previous
                    </button>
                    <span className="px-4 py-2 text-gray-700">
                      Page {currentPage} of {totalPages}
                    </span>
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50 transition"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
