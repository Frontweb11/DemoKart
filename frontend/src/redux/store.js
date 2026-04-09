import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./userSlice";
import cartReducer from "./cartSlice";

const store = configureStore({
  reducer: {
    user: userSlice,
    cart: cartReducer,
  },
});

export default store;
