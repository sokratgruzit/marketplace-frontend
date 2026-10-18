import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import type { ShopRootState, ShopAppDispatch } from "./index";

/**
 * Custom strictly typed hooks ensuring isolated compile-time checks
 * inside the Shop micro-app scope boundary.
 */
export const useShopDispatch = () => useDispatch<ShopAppDispatch>();
export const useShopSelector: TypedUseSelectorHook<ShopRootState> = useSelector;
