import { useState, useMemo } from "react";
import {
  OrderResponse,
  useVendorOrders,
  useUpdateVendorOrderStatus,
} from "@marketplace-frontend/api";

export type VendorOrderFilter =
  | "all"
  | "active"
  | "shipped"
  | "delivered"
  | "cancelled";

export const useVendorOrdersManager = () => {
  const {
    data: orders = [],
    isLoading,
    error: ordersError,
  } = useVendorOrders();

  const updateStatusMutation = useUpdateVendorOrderStatus();

  const [statusFilter, setStatusFilter] = useState<VendorOrderFilter>("all");
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>(
    {},
  );
  const [actionError, setActionError] = useState<string | null>(null);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (statusFilter === "all") return true;
      if (statusFilter === "active") {
        return (
          order.status === "paid" ||
          order.status === "confirmed" ||
          order.status === "pending" ||
          order.status === "payment_pending"
        );
      }
      return order.status === statusFilter;
    });
  }, [orders, statusFilter]);

  const getTrackingInputValue = (order: OrderResponse): string => {
    if (trackingInputs[order.id] !== undefined) {
      return trackingInputs[order.id];
    }
    return order.trackingNumber || "";
  };

  const handleTrackingInputChange = (orderId: string, value: string) => {
    setTrackingInputs((prev) => ({
      ...prev,
      [orderId]: value,
    }));
  };

  const handleConfirmOrder = async (orderId: string) => {
    setActionError(null);
    setUpdatingOrderId(orderId);
    try {
      await updateStatusMutation.mutateAsync({
        orderId,
        status: "confirmed",
      });
    } catch (err: any) {
      setActionError(err?.message || "Не удалось подтвердить заказ");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleShipOrder = async (order: OrderResponse) => {
    setActionError(null);
    const trackingNumber = getTrackingInputValue(order).trim();

    if (!trackingNumber) {
      setActionError(
        `Укажите трек-номер Почты России перед отправкой заказа #${order.id.slice(0, 8)}`,
      );
      return;
    }

    setUpdatingOrderId(order.id);
    try {
      await updateStatusMutation.mutateAsync({
        orderId: order.id,
        status: "shipped",
        trackingNumber,
      });
    } catch (err: any) {
      setActionError(err?.message || "Не удалось обновить статус отправки");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const handleDeliverOrder = async (orderId: string) => {
    setActionError(null);
    setUpdatingOrderId(orderId);
    try {
      await updateStatusMutation.mutateAsync({
        orderId,
        status: "delivered",
      });
    } catch (err: any) {
      setActionError(err?.message || "Не удалось завершить доставку заказа");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return {
    orders: filteredOrders,
    totalOrdersCount: orders.length,
    isLoading,
    ordersError,
    statusFilter,
    setStatusFilter,
    actionError,
    updatingOrderId,
    getTrackingInputValue,
    handleTrackingInputChange,
    handleConfirmOrder,
    handleShipOrder,
    handleDeliverOrder,
  };
};
