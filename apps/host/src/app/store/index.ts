import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./auth.slice";

/**
 * Centralized high-performance Root Store dispatcher.
 * Flat architecture configured directly under the app/store directory boundary.
 */
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
