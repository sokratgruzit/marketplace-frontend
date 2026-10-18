import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useInfiniteProducts } from "@marketplace-frontend/api";
import { ProductCard } from "./product-card";

const DICTIONARY = {
  loadMore: "Показать еще",
  loadingNext: "Загрузка товаров...",
  empty: "Товары не найдены. Попробуйте изменить параметры фильтрации.",
};

/**
 * High-Fidelity Product Grid Widget.
 * Reactive architecture parsing router URL parameters into TanStack Query contexts,
 * orchestrating mobile-first 2-column grids and managing infinite scroll boundaries.
 */
export const ProductGrid = () => {
  const [searchParams] = useSearchParams();

  // 1. Reactively construct filter payload bounds directly extracted from current URL search metrics
  const filters = useMemo(() => {
    return {
      categoryId: searchParams.get("categoryId") || undefined,
      onlyAvailable: searchParams.get("onlyAvailable") === "true",
      title: searchParams.get("search") || undefined,
      limit: 20,
    };
  }, [searchParams]);

  // 2. Hydrate multi-stage paging cache matrix streams straight via custom infinite hook link
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteProducts(filters);

  // 3. Structural data parsing flattening dynamic pages collections into a clean single array pool
  const allProducts = useMemo(() => {
    return data?.pages.flatMap((page) => page.data) ?? [];
  }, [data]);

  // Primary loader viewport fallback shield tracking network validation states
  if (isLoading) {
    return (
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 font-sans animate-pulse">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="aspect-square bg-stone-100 rounded-2xl border border-stone-200/40"
          />
        ))}
      </div>
    );
  }

  // Zero-state data degradation fallback handler
  if (allProducts.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-12 px-4 text-center font-sans">
        <p className="text-sm font-medium text-stone-400 italic max-w-sm">
          {DICTIONARY.empty}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 md:gap-8 font-sans select-none">
      {/* Target Grid Space Architecture - Strict mobile-first 2-column configuration rule mapping */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {allProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Infinite Scroll Command Control Center Interface Anchor Layout */}
      {hasNextPage && (
        <div className="w-full flex justify-center pt-2 pb-4">
          <button
            type="button"
            disabled={isFetchingNextPage}
            onClick={() => fetchNextPage()}
            className="w-full sm:w-auto min-w-50 min-h-11 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm px-6 rounded-xl transition-all cursor-pointer select-none active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none shadow-xs touch-action-manipulation"
          >
            {isFetchingNextPage ? DICTIONARY.loadingNext : DICTIONARY.loadMore}
          </button>
        </div>
      )}
    </div>
  );
};
