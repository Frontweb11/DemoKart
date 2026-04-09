// redux/cartSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:8000/api/v1/cart";

// Async thunks
export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to fetch cart",
      );
    }
  },
);

export const addItemAsync = createAsyncThunk(
  "cart/addItem",
  async (product, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.post(
        `${API}/add`,
        { productId: product._id, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to add item",
      );
    }
  },
);

export const updateQuantityAsync = createAsyncThunk(
  "cart/updateQuantity",
  async ({ productId, quantity }, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.put(
        `${API}/update`,
        { productId, quantity },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to update quantity",
      );
    }
  },
);

export const removeItemAsync = createAsyncThunk(
  "cart/removeItem",
  async (productId, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.delete(`${API}/remove/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to remove item",
      );
    }
  },
);

export const clearCartAsync = createAsyncThunk(
  "cart/clearCart",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("accessToken");
      const res = await axios.delete(`${API}/clear`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.cart;
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.message || "Failed to clear cart",
      );
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    totalQuantity: 0,
    totalPrice: 0,
    loading: false,
    error: null,
  },
  reducers: {
    // Keep a local addItem only for offline/fallback (optional)
    addItemLocal: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((i) => i._id === product._id);
      if (existing) {
        existing.quantity++;
        existing.totalPrice = existing.price * existing.quantity;
      } else {
        state.items.push({
          _id: product._id,
          name: product.productName,
          price: product.productPrice,
          image: product.productImg?.[0]?.url || "",
          quantity: 1,
          totalPrice: product.productPrice,
        });
      }
      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
      state.totalPrice = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.totalQuantity = action.payload.totalQuantity;
        state.totalPrice = action.payload.totalPrice;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addItemAsync.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalQuantity = action.payload.totalQuantity;
        state.totalPrice = action.payload.totalPrice;
      })
      .addCase(updateQuantityAsync.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalQuantity = action.payload.totalQuantity;
        state.totalPrice = action.payload.totalPrice;
      })
      .addCase(removeItemAsync.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.totalQuantity = action.payload.totalQuantity;
        state.totalPrice = action.payload.totalPrice;
      })
      .addCase(clearCartAsync.fulfilled, (state) => {
        state.items = [];
        state.totalQuantity = 0;
        state.totalPrice = 0;
      });
  },
});

export const { addItemLocal } = cartSlice.actions;
export default cartSlice.reducer;
