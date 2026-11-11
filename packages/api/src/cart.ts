import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "./client";
import type { Product } from "./types";

export interface BackendCartItem {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

export interface HydratedCartItem {
  productId: string;
  title: string;
  price: number;
  mainImage: string | null;
  quantity: number;
  vendorId: string;
  availableStock: number;
}

// -------------------------------------------------------------------------------------------------
// ATOMIC API NETWORK LAYER REQUESTS
// -------------------------------------------------------------------------------------------------

export const fetchRawCart = async (): Promise<BackendCartItem[]> => {
  const { data } = await apiClient.get<BackendCartItem[]>("/cart");
  return data;
};

export const fetchHydratedCart = async (): Promise<HydratedCartItem[]> => {
  const rawItems = await fetchRawCart();
  if (!rawItems || rawItems.length === 0) return [];

  const resolvedItems = await Promise.all(
    rawItems.map(async (item) => {
      try {
        const { data } = await apiClient.get<{
          success: boolean;
          data: Product;
        }>(`/catalog/products/${item.productId}`);
        const product = data.data;

        if (!product || product.availableStock <= 0) {
          return null;
        }

        return {
          productId: product.id,
          title: product.title,
          price: product.price,
          mainImage: product.mainImage ?? null,
          quantity: Math.min(item.quantity, product.availableStock),
          vendorId: product.vendorId,
          availableStock: product.availableStock,
        } satisfies HydratedCartItem;
      } catch {
        return null;
      }
    }),
  );

  return resolvedItems.filter(
    (item): item is HydratedCartItem => item !== null,
  );
};

export const addCartItemApi = async (payload: {
  productId: string;
  quantity?: number;
}) => {
  const { data } = await apiClient.post("/cart/items", payload);
  return data;
};

export const removeCartItemApi = async (productId: string) => {
  const { data } = await apiClient.delete(`/cart/items/${productId}`);
  return data;
};

export const clearCartApi = async () => {
  const { data } = await apiClient.delete("/cart");
  return data;
};

// -------------------------------------------------------------------------------------------------
// REACTIVE TANSTACK QUERY HOOKS BINDINGS
// -------------------------------------------------------------------------------------------------

export const useHydratedCart = (enabled: boolean) => {
  return useQuery({
    queryKey: ["cart", "hydrated"],
    queryFn: fetchHydratedCart,
    enabled,
    staleTime: 60 * 1000,
  });
};

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addCartItemApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

export const useRemoveFromCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeCartItemApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};

export const useClearCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearCartApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
  });
};
