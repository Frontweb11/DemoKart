import React, { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";

const SidebarFilter = ({ filters, onFilterChange }) => {
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState(
    filters.category || [],
  );
  const [searchCategory, setSearchCategory] = useState("");
  const [tempMinPrice, setTempMinPrice] = useState(filters.minPrice ?? 0);
  const [tempMaxPrice, setTempMaxPrice] = useState(filters.maxPrice ?? 1000000);
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const MAX_PRICE = 1000000;

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      try {
        const { data } = await axios.get(
          "http://localhost:8000/api/v1/products/categories",
        );
        if (data.success && Array.isArray(data.categories))
          setCategories(data.categories);
      } catch (err) {
        console.error("Category fetch error:", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Sync with parent filters when they change externally (e.g., clear all)
  useEffect(() => {
    setSelectedCategories(filters.category || []);
    setTempMinPrice(filters.minPrice ?? 0);
    setTempMaxPrice(filters.maxPrice ?? MAX_PRICE);
  }, [filters]);

  // Category change – immediate
  const handleCategoryChange = (cat) => {
    const updated = selectedCategories.includes(cat)
      ? selectedCategories.filter((c) => c !== cat)
      : [...selectedCategories, cat];
    setSelectedCategories(updated);
    onFilterChange({
      ...filters,
      category: updated,
      minPrice: tempMinPrice,
      maxPrice: tempMaxPrice,
    });
  };

  // Price change – debounced to avoid excessive API calls
  const [priceTimeout, setPriceTimeout] = useState(null);
  const handlePriceChange = (min, max) => {
    setTempMinPrice(min);
    setTempMaxPrice(max);
    if (priceTimeout) clearTimeout(priceTimeout);
    const timeout = setTimeout(() => {
      onFilterChange({
        ...filters,
        category: selectedCategories,
        minPrice: min,
        maxPrice: max,
      });
    }, 300);
    setPriceTimeout(timeout);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setTempMinPrice(0);
    setTempMaxPrice(MAX_PRICE);
    setSearchCategory("");
    onFilterChange({ category: [], minPrice: undefined, maxPrice: undefined });
  };

  const filteredCategories = useMemo(() => {
    if (!searchCategory) return categories;
    return categories.filter((cat) =>
      cat.toLowerCase().includes(searchCategory.toLowerCase()),
    );
  }, [categories, searchCategory]);

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    tempMinPrice > 0 ||
    tempMaxPrice < MAX_PRICE;

  return (
    <div className="w-64 bg-white rounded-xl shadow-sm border border-gray-200 p-5 h-fit sticky top-24">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg text-gray-800">Filters</h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div className="mb-6 border-b border-gray-100 pb-4">
        <button
          type="button"
          onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          className="flex justify-between w-full font-medium text-gray-700 mb-2"
        >
          Category <span>{isCategoryOpen ? "▲" : "▼"}</span>
        </button>
        {isCategoryOpen && (
          <>
            <input
              type="text"
              placeholder="Search category"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="w-full mb-3 px-2 py-1.5 border border-gray-200 rounded-lg text-sm"
            />
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {loadingCategories ? (
                <p className="text-sm text-gray-400">Loading...</p>
              ) : filteredCategories.length === 0 ? (
                <p className="text-sm text-gray-400">No categories</p>
              ) : (
                filteredCategories.map((cat, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleCategoryChange(cat)}
                      className="rounded border-gray-300 text-blue-600"
                    />
                    <span>{cat}</span>
                  </label>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Price Range */}
      <div>
        <button
          type="button"
          onClick={() => setIsPriceOpen(!isPriceOpen)}
          className="flex justify-between w-full font-medium text-gray-700 mb-2"
        >
          Price Range <span>{isPriceOpen ? "▲" : "▼"}</span>
        </button>
        {isPriceOpen && (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 block mb-1">
                Min Price: ${tempMinPrice}
              </label>
              <input
                type="range"
                min="0"
                max={MAX_PRICE}
                step="10"
                value={tempMinPrice}
                onChange={(e) =>
                  handlePriceChange(Number(e.target.value), tempMaxPrice)
                }
                className="w-full"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">
                Max Price: ${tempMaxPrice}
              </label>
              <input
                type="range"
                min="0"
                max={MAX_PRICE}
                step="10"
                value={tempMaxPrice}
                onChange={(e) =>
                  handlePriceChange(tempMinPrice, Number(e.target.value))
                }
                className="w-full"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SidebarFilter;
