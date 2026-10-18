import { configureStore, combineReducers } from "@reduxjs/toolkit";
import type { Reducer } from "@reduxjs/toolkit";
import { authReducer } from "./auth.slice";

// Static core reducers persisted inside the Host shell lifecycle
const staticReducers = {
  auth: authReducer,
};

// Internal registry tracking dynamic runtime microfrontend slices
const asyncReducers: Record<string, Reducer> = {};

/**
 * Orchestrators structural consolidation merging static roots with dynamic runtime expansions
 */
const createRootReducer = () => {
  return combineReducers({
    ...staticReducers,
    ...asyncReducers,
  });
};

/**
 * Centralized high-performance Root Store dispatcher with Dynamic Injection capabilities.
 * Flat architecture configured directly under the app/store directory boundary.
 */
export const store = configureStore({
  reducer: createRootReducer(),
});

// Custom runtime interface extension extending configureStore boundary specs
export type InjectedStore = typeof store & {
  injectReducer: (key: string, asyncReducer: Reducer) => void;
};

/**
 * Atomically injects an external runtime reducer slice into the root ledger memory.
 * Prevents execution redundancy if the target slice configuration is already bound.
 */
(store as InjectedStore).injectReducer = (
  key: string,
  asyncReducer: Reducer,
) => {
  if (asyncReducers[key] === asyncReducer) return;

  asyncReducers[key] = asyncReducer;
  store.replaceReducer(createRootReducer());
};

// Dynamically evaluates runtime store structural blueprint shape
export type RootState = ReturnType<typeof store.getState> & {
  cart?: any; // Reserves compile-time footprint interface slice hook for external Cart extensions
};

export type AppDispatch = typeof store.dispatch;
