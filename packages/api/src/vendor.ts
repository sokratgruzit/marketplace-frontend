import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "./client";
import {
  Category,
  Product,
  ProductListResponse,
  CreateProductPayload,
  UpdateProductPayload,
  OrderResponse,
  VendorPayoutPayload,
  VendorPayoutResult,
  VendorBalance,
} from "./types";

// -----------------------------------------------------------------------------
// API ФУНКЦИИ ДЛЯ КАБИНЕТА МАСТЕРА (VENDOR)
// -----------------------------------------------------------------------------

export const fetchVendorCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<Category[]>("/catalog/categories");
  return data;
};

export const fetchVendorProducts = async (
  vendorId: string,
  page = 1,
  limit = 10,
): Promise<ProductListResponse> => {
  const { data } = await apiClient.get<ProductListResponse>(
    "/catalog/products",
    {
      params: { vendorId, page, limit },
    },
  );
  return data;
};

export const createVendorProduct = async (
  payload: CreateProductPayload,
): Promise<Product> => {
  const { data } = await apiClient.post<Product>("/catalog/products", payload);
  return data;
};

export const updateVendorProduct = async ({
  id,
  payload,
}: {
  id: string;
  payload: UpdateProductPayload;
}): Promise<Product> => {
  const { data } = await apiClient.patch<Product>(
    `/catalog/products/${id}`,
    payload,
  );
  return data;
};

export const deleteVendorProduct = async (id: string): Promise<void> => {
  await apiClient.delete(`/catalog/products/${id}`);
};

export const replenishProductStock = async ({
  productId,
  amount,
}: {
  productId: string;
  amount: number;
}) => {
  const { data } = await apiClient.post("/inventory/replenish", {
    productId,
    amount,
  });
  return data;
};

export const adjustProductStock = async ({
  productId,
  exactAmount,
}: {
  productId: string;
  exactAmount: number;
}) => {
  const { data } = await apiClient.patch("/inventory/adjust", {
    productId,
    exactAmount,
  });
  return data;
};

export const fetchVendorOrders = async (): Promise<OrderResponse[]> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: OrderResponse[];
  }>("/orders/vendor");
  return data.data;
};

export const updateVendorOrderStatus = async ({
  orderId,
  status,
  trackingNumber,
}: {
  orderId: string;
  status: string;
  trackingNumber?: string;
}): Promise<OrderResponse> => {
  const { data } = await apiClient.patch<{
    success: boolean;
    data: OrderResponse;
  }>(`/orders/${orderId}/vendor-status`, {
    status,
    trackingNumber,
  });
  return data.data;
};

// -----------------------------------------------------------------------------
// TANSTACK QUERY ХУКИ
// -----------------------------------------------------------------------------

export const useVendorCategories = () => {
  return useQuery({
    queryKey: ["catalog", "categories"],
    queryFn: fetchVendorCategories,
  });
};

export const useVendorProducts = (vendorId?: string, page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["vendor", "products", vendorId, page, limit],
    queryFn: () => fetchVendorProducts(vendorId!, page, limit),
    enabled: Boolean(vendorId),
  });
};

export const useCreateVendorProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createVendorProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "products"] });
    },
  });
};

export const useUpdateVendorProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateVendorProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "products"] });
    },
  });
};

export const useDeleteVendorProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteVendorProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "products"] });
    },
  });
};

export const useReplenishProductStock = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: replenishProductStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "products"] });
    },
  });
};

export const useAdjustProductStock = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: adjustProductStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "products"] });
    },
  });
};

export const useVendorOrders = () => {
  return useQuery({
    queryKey: ["vendor", "orders"],
    queryFn: fetchVendorOrders,
  });
};

export const useUpdateVendorOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateVendorOrderStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "orders"] });
    },
  });
};

export const fetchVendorBalance = async (): Promise<VendorBalance> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: VendorBalance;
  }>("/billing/balance");
  return data.data;
};

export const requestVendorPayout = async (
  payload: VendorPayoutPayload,
): Promise<VendorPayoutResult> => {
  const { data } = await apiClient.post<{
    success: boolean;
    data: VendorPayoutResult;
  }>("/billing/payout", payload);
  return data.data;
};

export const useVendorBalance = () => {
  return useQuery({
    queryKey: ["vendor", "balance"],
    queryFn: fetchVendorBalance,
  });
};

export const useRequestVendorPayout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: requestVendorPayout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vendor", "balance"] });
    },
  });
};
