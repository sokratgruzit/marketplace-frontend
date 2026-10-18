import { useMemo } from "react";
import { useCategories, buildCategoryTree } from "@marketplace-frontend/api";
import { CategoryItem } from "./category-item";

/**
 * Modern Horizontal Category Chip-Stream Component.
 * Converts hierarchical database trees into a high-density, horizontal-scrolling
 * swipeable perimeter mimicking production-grade e-commerce micro-interactions.
 */
export const CategoryFilter = () => {
  // 1. Hydrate raw flat database collections straight from network layer hooks
  const { data: flatCategories = [], isLoading, isError } = useCategories();

  // 2. Structural data transformation memoized strictly to mitigate re-rendering performance traps
  const categoryTree = useMemo(() => {
    return buildCategoryTree(flatCategories);
  }, [flatCategories]);

  // Modern horizontal loading skeleton row
  if (isLoading) {
    return (
      <div className="w-full flex items-center gap-2 overflow-hidden py-1 px-0.5 font-sans">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-8 w-24 bg-stone-100 rounded-full animate-pulse shrink-0"
          />
        ))}
      </div>
    );
  }

  // Graceful state degradation barrier fallback layout
  if (isError) {
    return (
      <div className="w-full p-2 bg-red-50/40 border border-red-100/60 rounded-xl text-center font-sans">
        <p className="text-xs font-medium text-red-500">Ошибка категорий</p>
      </div>
    );
  }

  return (
    <nav className="w-full font-sans select-none relative">
      {/* 
        Horizontal Slider Perimeter. 
        Enforces flex-row layout with touch scrollbars entirely clipped via utility wrappers.
      */}
      <div className="w-full flex flex-row items-center gap-2 overflow-x-auto py-1 px-0.5 scrollbar-none snap-x snap-mandatory [-webkit-overflow-scrolling:touch]">
        {categoryTree.length === 0 ? (
          <p className="text-xs text-stone-400 px-2 italic">Категории пусты</p>
        ) : (
          categoryTree.map((rootNode) => (
            <div key={rootNode.id} className="shrink-0 snap-start">
              <CategoryItem node={rootNode} />
            </div>
          ))
        )}
      </div>
    </nav>
  );
};
