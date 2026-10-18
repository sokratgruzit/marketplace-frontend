import { Category } from "../types";

// Расширяем исходный интерфейс категории свойством children под дерево
export interface CategoryNode extends Category {
  children: CategoryNode[];
}

/**
 * High-performance, single-pass linear algorithm to map a flat categories database
 * array footprint into a deeply nested hierarchical structural tree node layout.
 */
export const buildCategoryTree = (
  flatCategories: Category[],
): CategoryNode[] => {
  if (!flatCategories || flatCategories.length === 0) return [];

  const roots: CategoryNode[] = [];
  const mapping: Record<string, CategoryNode> = {};

  // Step 1: Pre-populate mapping ledger with deep-copied entities to break strict reactivity traps
  flatCategories.forEach((category) => {
    mapping[category.id] = {
      ...category,
      children: [],
    };
  });

  // Step 2: Linear execution routing nodes straight into parent structures or root perimeter
  flatCategories.forEach((category) => {
    const currentNode = mapping[category.id];
    const parentId = category.parentId;

    if (parentId && mapping[parentId]) {
      // Dynamic reference routing pushes node straight into parent's memory cell
      mapping[parentId].children.push(currentNode);
    } else {
      // If parentId is missing or doesn't map, entity is assigned a Root Node status
      roots.push(currentNode);
    }
  });

  return roots;
};
