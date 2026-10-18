import { useQuery, useMutation } from "@tanstack/react-query";
import { apiClient } from "./client";
import type { CheckoutOrderPayload, OrderResponse } from "./types";

// -------------------------------------------------------------------------------------------------
// ATOMIC API NETWORK LAYER REQUESTS
// -------------------------------------------------------------------------------------------------

/**
 * Создать новый заказ покупателя
 */
export const createOrder = async (
  payload: CheckoutOrderPayload,
): Promise<{ success: boolean; message: string; data: OrderResponse }> => {
  const { data } = await apiClient.post("/orders/create", payload);
  return data;
};

/**
 * Получить список всех заказов текущего пользователя
 */
export const fetchAllOrders = async (): Promise<{
  success: boolean;
  data: OrderResponse[];
}> => {
  const { data } = await apiClient.get("/orders");
  return data;
};

/**
 * Получить детальную информацию по конкретному заказу по его ID
 */
export const fetchOrderById = async (
  orderId: string,
): Promise<{ success: boolean; data: OrderResponse }> => {
  const { data } = await apiClient.get(`/orders/${orderId}`);
  return data;
};

/**
 * Отменить заказ покупателя (доступно только для заказов в статусе pending)
 */
export const cancelOrder = async (
  orderId: string,
): Promise<{ success: boolean; message: string; data: OrderResponse }> => {
  const { data } = await apiClient.post(`/orders/${orderId}/cancel`);
  return data;
};

// -------------------------------------------------------------------------------------------------
// REACTIVE TANSTACK QUERY HOOKS BINDINGS
// -------------------------------------------------------------------------------------------------

/**
 * Хук мутации для оформления заказа в корзине
 */
export const useCreateOrder = () => {
  return useMutation({
    mutationFn: createOrder,
  });
};

/**
 * Хук запроса для получения истории всех заказов пользователя
 */
export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchAllOrders,
  });
};

/**
 * Хук запроса для получения конкретного заказа по ID (с защитой от пустых запросов)
 */
export const useOrderDetails = (orderId: string | undefined) => {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => fetchOrderById(orderId!),
    enabled: !!orderId,
  });
};

/**
 * Хук мутации для самостоятельной отмены заказа пользователем
 */
export const useCancelOrder = () => {
  return useMutation({
    mutationFn: cancelOrder,
  });
};
