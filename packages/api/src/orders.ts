import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["catalog", "products"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchAllOrders,
    refetchOnMount: "always",
  });
};

/**
 * Хук запроса для получения конкретного заказа по ID (с защитой от пустых запросов)
 */
export const useOrderDetails = (
  orderId: string | undefined,
  forceFastPoll = false,
) => {
  return useQuery({
    queryKey: ["orders", orderId],
    queryFn: () => fetchOrderById(orderId!),
    enabled: !!orderId,
    refetchInterval: (query) => {
      const order = query.state.data?.data;
      if (!order) return 1500;

      // Пока Сага считает доставку и создает счет — пуллим каждые 1.5 сек
      if (order.status === "pending" && !order.invoiceId) {
        return 1500;
      }

      // Если пользователь нажал "Оплатить" или "Отменить" и ждет смены статуса — пуллим каждые 1 сек
      if (order.status === "pending" && forceFastPoll) {
        return 1000;
      }

      return false;
    },
  });
};

/**
 * Оплатить выставленный инвойс по его ID
 */
export const payInvoice = async (
  invoiceId: string,
): Promise<{ success: boolean; message: string; data: any }> => {
  const { data } = await apiClient.post("/billing/pay", { invoiceId });
  return data;
};

/**
 * Хук мутации для проведения оплаты счета
 */
export const usePayInvoice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: payInvoice,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

/**
 * Хук мутации для самостоятельной отмены заказа пользователем
 */
export const useCancelOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["catalog", "products"] });
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};
