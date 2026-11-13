import { useState, useMemo, FormEvent } from "react";
import {
  useCategories,
  useCreateCategory,
  Category,
} from "@marketplace-frontend/api";
import { createCategorySchema } from "./category.validator";

export interface CategoryTreeNode extends Category {
  children: Category[];
}

const DICTIONARY = {
  errors: {
    nameRequired: "Укажите название категории",
    createFailed: "Не удалось создать категорию",
  },
};

export const useAdminCategories = () => {
  const {
    data: categories = [],
    isLoading,
    error: categoriesError,
  } = useCategories();

  const createMutation = useCreateCategory();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [parentId, setParentId] = useState<string>("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const { tree, rootCategories, orphanCategories } = useMemo(() => {
    const map = new Map<string, CategoryTreeNode>();
    for (const cat of categories) {
      map.set(cat.id, { ...cat, children: [] });
    }

    const roots: CategoryTreeNode[] = [];
    const orphans: Category[] = [];

    for (const cat of categories) {
      const node = map.get(cat.id)!;
      if (!cat.parentId) {
        roots.push(node);
      } else {
        const parentNode = map.get(cat.parentId);
        if (parentNode) {
          parentNode.children.push(cat);
        } else {
          orphans.push(cat);
        }
      }
    }

    return {
      tree: roots,
      rootCategories: roots,
      orphanCategories: orphans,
    };
  }, [categories]);

  const openCreateModal = (defaultParentId: string = "") => {
    setName("");
    setParentId(defaultParentId);
    setDescription("");
    setFormError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (createMutation.isPending) return;
    setIsModalOpen(false);
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validation = createCategorySchema.safeParse({
      name,
      parentId: parentId || null,
      description: description || null,
    });

    if (!validation.success) {
      setFormError(
        validation.error.issues?.[0]?.message || DICTIONARY.errors.nameRequired,
      );
      return;
    }

    try {
      await createMutation.mutateAsync({
        name: validation.data.name,
        parentId: validation.data.parentId || null,
        description: validation.data.description || null,
      });
      setIsModalOpen(false);
      setName("");
      setParentId("");
      setDescription("");
    } catch (err: any) {
      setFormError(
        err?.response?.data?.error ||
          err?.message ||
          DICTIONARY.errors.createFailed,
      );
    }
  };

  return {
    totalCount: categories.length,
    tree,
    rootCategories,
    orphanCategories,
    isLoading,
    categoriesError,
    isModalOpen,
    name,
    parentId,
    description,
    formError,
    isSaving: createMutation.isPending,
    setName,
    setParentId,
    setDescription,
    openCreateModal,
    closeModal,
    handleSubmit,
  };
};
