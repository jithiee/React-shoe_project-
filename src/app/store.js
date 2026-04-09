import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../slices/products/productsSlice";
import cartReducer from "../slices/cart/cartSlice";
import userReducer from "../slices/user/userSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    user: userReducer,
  },
});