import {
  useQuery,
  useMutation,
  useInfiniteQuery,
  UseQueryResult,
  UseMutationResult,
  useQueryClient,
} from "@tanstack/react-query";
import { apiClient } from "./client";
import {
  Category,
  CreateCategoryPayload,
  Product,
  CreateProductPayload,
  GetProductsFilters,
  ProductListResponse,
} from "./types";

/**
 * Sends a GET request to fetch flat array of all product categories
 */
const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<Category[]>("/catalog/categories");
  return data;
};

/**
 * Sends a POST request to create a new category (Admin boundary)
 */
const createCategory = async (
  payload: CreateCategoryPayload,
): Promise<Category> => {
  const { data } = await apiClient.post<Category>(
    "/catalog/categories",
    payload,
  );
  return data;
};

/**
 * Sends a GET request to retrieve a paginated and filtered slice of products
 */
const fetchProducts = async (
  filters: GetProductsFilters,
): Promise<ProductListResponse> => {
  // Normalize parameters to strictly align with backend router string requirements
  const params = {
    ...filters,
    onlyAvailable:
      filters.onlyAvailable === true || filters.onlyAvailable === "true"
        ? "true"
        : undefined,
  };

  const { data } = await apiClient.get<ProductListResponse>(
    "/catalog/products",
    { params },
  );
  return data;
};

/**
 * Sends a POST request to issue a new product into the ecosystem (Vendor boundary)
 */
const createProduct = async (
  payload: CreateProductPayload,
): Promise<Product> => {
  const { data } = await apiClient.post<Product>("/catalog/products", payload);
  return data;
};

/**
 * React Query hook for retrieving the global product categories list.
 * Cache is persisted indefinitely as categories are updated infrequently.
 */
export const useCategories = (): UseQueryResult<Category[], Error> => {
  return useQuery<Category[], Error>({
    queryKey: ["catalog", "categories"],
    queryFn: fetchCategories,
    staleTime: 10 * 60 * 1000, // 10 minutes cache validity
  });
};

/**
 * React Query mutation hook for category generation.
 * Enforces automatic cache invalidation of the categories array footprint upon success.
 */
export const useCreateCategory = (): UseMutationResult<
  Category,
  Error,
  CreateCategoryPayload
> => {
  const queryClient = useQueryClient();
  return useMutation<Category, Error, CreateCategoryPayload>({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["catalog", "categories"] });
    },
  });
};

/**
 * React Query hook for catalog vitrine display orchestration.
 * Explicitly structures filters as reactive query keys to isolate data cache footprints.
 */
export const useProducts = (
  filters: GetProductsFilters,
): UseQueryResult<ProductListResponse, Error> => {
  return useQuery<ProductListResponse, Error>({
    queryKey: ["catalog", "products", filters],
    queryFn: () => fetchProducts(filters),
    placeholderData: (previousData) => window.structuredClone(previousData), // Smooth transition during pagination pulls
  });
};

/**
 * High-Performance Mobile-First Infinite Query hook for the main store vitrine.
 * Accumulates database paging slices into a continuous data array pool.
 */
/**
 * High-Performance Mobile-First Infinite Query hook for the main store vitrine.
 * Accumulates database paging slices into a continuous data array pool.
 */
export const useInfiniteProducts = (
  filters: Omit<GetProductsFilters, "page">,
) => {
  return useInfiniteQuery<ProductListResponse, Error>({
    queryKey: ["catalog", "products", "infinite", filters],
    queryFn: ({ pageParam = 1 }) =>
      fetchProducts({ ...filters, page: pageParam as number }),
    initialPageParam: 1,
    // Explicitly parses backend metadata payload to compute the next valid page index link
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.meta;
      return page < totalPages ? page + 1 : undefined;
    },
    staleTime: 2 * 60 * 1000, // 2 minutes data freshness guard
  });
};

/**
 * React Query mutation hook for secure vendor product deployment.
 * Forces automated catalog layout cache invalidation to instantly integrate updates.
 */
export const useCreateProduct = (): UseMutationResult<
  Product,
  Error,
  CreateProductPayload
> => {
  const queryClient = useQueryClient();
  return useMutation<Product, Error, CreateProductPayload>({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["catalog", "products"] });
    },
  });
};

/**
 * Sends a GET request to fetch a single product record by its UUID
 */
const fetchProductById = async (id: string): Promise<Product> => {
  const { data } = await apiClient.get<{ success: boolean; data: Product }>(
    `/catalog/products/${id}`,
  );
  return data.data;
};

/**
 * React Query hook for retrieving individual product details.
 * Prevents network spam by skipping execution if the id parameter is missing.
 */
export const useProduct = (id?: string): UseQueryResult<Product, Error> => {
  return useQuery<Product, Error>({
    queryKey: ["catalog", "products", "detail", id],
    queryFn: () => fetchProductById(id!),
    enabled: !!id, // Safety gate: query will not fire if id is undefined or empty
    staleTime: 5 * 60 * 1000, // 5 minutes fresh data lock
    refetchOnMount: "always",
  });
};
