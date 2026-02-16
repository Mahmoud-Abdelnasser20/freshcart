import { createSlice } from "@reduxjs/toolkit";
import { CartItem } from "../types/cart.types";

export interface CartState {
  numOfCartItems: number;
  cartId: string | null;
  products: CartItem[];
  totalCartPrice: number;
  isLoading: boolean;
  error: string | null;
}

const initialState: CartState = {
  numOfCartItems: 0,
  cartId: null,
  products: [],
  totalCartPrice: 0,
  isLoading: false,
  error: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartData: (state, action) => {
      const { numOfCartItems, cartId, products, totalCartPrice } =
        action.payload;
      state.numOfCartItems = numOfCartItems;
      state.cartId = cartId;
      state.products = products;
      state.totalCartPrice = totalCartPrice;
      state.isLoading = false;
      state.error = null;
    },
    setCartLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setCartError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    clearCart: (state) => {
      state.numOfCartItems = 0;
      state.cartId = null;
      state.products = [];
      state.totalCartPrice = 0;
      state.error = null;
    },
  },
});

export const cartReducer = cartSlice.reducer;
export const { setCartData, setCartLoading, setCartError, clearCart } =
  cartSlice.actions;
