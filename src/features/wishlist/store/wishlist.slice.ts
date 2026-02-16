import { createSlice } from "@reduxjs/toolkit";
import { WishlistItem } from "../types/wishlist.types";

export interface WishlistState {
  count: number;
  data: WishlistItem[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WishlistState = {
  count: 0,
  data: [],
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setWishlistData: (state, action) => {
      state.count = action.payload.count;
      state.data = action.payload.data;
      state.isLoading = false;
      state.error = null;
    },

    setWishlistLoading: (state, action) => {
      state.isLoading = action.payload;
    },

    setWishlistError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },

    clearWishlist: (state) => {
      state.count = 0;
      state.data = [];
      state.error = null;
    },
  },
});

export const wishlistReducer = wishlistSlice.reducer;
export const {
  setWishlistData,
  setWishlistLoading,
  setWishlistError,
  clearWishlist,
} = wishlistSlice.actions;
