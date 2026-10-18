import { configureStore } from "@reduxjs/toolkit";
import { cartReducer } from "./cart.slice";

/**
 * Isolated high-performance Redux Store for the Shop Microfrontend workspace.
 * Encapsulates client-side cart mechanics independently from the Host shell ecosystem.
 */
export const shopStore = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type ShopRootState = ReturnType<typeof shopStore.getState>;
export type ShopAppDispatch = typeof shopStore.dispatch;
