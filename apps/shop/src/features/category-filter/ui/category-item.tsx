import { useSearchParams } from "react-router-dom";
import { CategoryNode } from "@marketplace-frontend/api";

interface CategoryItemProps {
  node: CategoryNode;
}

/**
 * Modern High-Density Category Chip Component.
 * Transforms database node entities into pill-shaped active control anchors
 * following strict Ozon/WB mobile-first responsive presentation rules.
 */
export const CategoryItem = ({ node }: CategoryItemProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentCategoryId = searchParams.get("categoryId");
  const isSelected = currentCategoryId === node.id;

  const handleSelect = () => {
    const newParams = new URLSearchParams(searchParams);

    if (isSelected) {
      // Second tap gracefully clears the category parameter context
      newParams.delete("categoryId");
    } else {
      // Direct insertion of targeted category boundary token and page normalization
      newParams.set("categoryId", node.id);
      newParams.set("page", "1");
    }

    setSearchParams(newParams);
  };

  return (
    <button
      type="button"
      onClick={handleSelect}
      className={`inline-flex items-center justify-center px-4 h-8 text-xs font-semibold rounded-full transition-all border cursor-pointer select-none active:scale-[0.97] touch-action-manipulation whitespace-nowrap ${
        isSelected
          ? "bg-stone-900 border-stone-900 text-white font-bold shadow-xs"
          : "bg-stone-100/80 border-stone-200/40 text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:bg-stone-200"
      }`}
    >
      {node.name}
    </button>
  );
};
