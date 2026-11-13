import { useMemo } from "react";
import { useSelector } from "react-redux";
import { useVendorProducts, useVendorOrders } from "@marketplace-frontend/api";

const DICTIONARY = {
  defaultVendorName: "Мастер",
};

interface DecodedTokenPayload {
  id?: string;
  userId?: string;
  sub?: string;
  name?: string;
}

const decodeAuthToken = (token?: string | null): DecodedTokenPayload => {
  if (!token) return {};
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return {};
    const normalized = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(normalized));
  } catch {
    return {};
  }
};

export const useVendorOverview = () => {
  const token = useSelector((state: any) => state?.auth?.token) as
    | string
    | null
    | undefined;

  const decodedToken = useMemo(() => decodeAuthToken(token), [token]);
  const vendorId = decodedToken.id || decodedToken.userId || decodedToken.sub;

  const { data: productsResponse, isLoading: isProductsLoading } =
    useVendorProducts(vendorId);
  const { data: orders = [], isLoading: isOrdersLoading } = useVendorOrders();

  const stats = useMemo(() => {
    const products = productsResponse?.data ?? [];
    const totalProducts = productsResponse?.meta?.total ?? products.length;
    const inStockProducts = products.filter((p) => p.availableStock > 0).length;

    const activeOrdersCount = orders.filter(
      (o) =>
        o.status === "paid" ||
        o.status === "confirmed" ||
        o.status === "pending" ||
        o.status === "payment_pending",
    ).length;

    const shippedOrdersCount = orders.filter(
      (o) => o.status === "shipped",
    ).length;

    const completedRevenueRub =
      orders
        .filter((o) => o.status !== "cancelled" && o.status !== "pending")
        .reduce((sum, o) => sum + (o.vendorTotal ?? o.totalPrice), 0) / 100;

    return {
      totalProducts,
      inStockProducts,
      totalOrders: orders.length,
      activeOrdersCount,
      shippedOrdersCount,
      completedRevenueRub,
    };
  }, [productsResponse, orders]);

  return {
    vendorName: decodedToken.name || DICTIONARY.defaultVendorName,
    stats,
    recentOrders: orders.slice(0, 5),
    isLoading: isProductsLoading || isOrdersLoading,
  };
};
