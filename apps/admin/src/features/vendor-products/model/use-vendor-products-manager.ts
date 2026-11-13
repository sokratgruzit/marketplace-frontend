import { useState, useMemo, ChangeEvent, FormEvent } from "react";
import { useSelector } from "react-redux";
import {
  Product,
  useVendorCategories,
  useVendorProducts,
  useCreateVendorProduct,
  useUpdateVendorProduct,
  useDeleteVendorProduct,
  useReplenishProductStock,
  useAdjustProductStock,
  useUploadFile,
} from "@marketplace-frontend/api";
import {
  productFormSchema,
  productImageFileSchema,
} from "./product.validator";

const ITEMS_PER_PAGE = 10;

export interface ProductFormState {
  title: string;
  priceRub: string;
  stock: string;
  categoryId: string;
  description: string;
  mainImage: string;
  weight: string;
  length: string;
  width: string;
  height: string;
}

const INITIAL_FORM_STATE: ProductFormState = {
  title: "",
  priceRub: "",
  stock: "1",
  categoryId: "",
  description: "",
  mainImage: "",
  weight: "",
  length: "",
  width: "",
  height: "",
};

const extractUserIdFromToken = (token?: string | null): string | undefined => {
  if (!token) return undefined;
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return undefined;
    const normalized = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized));
    return decoded?.id || decoded?.userId || decoded?.sub;
  } catch {
    return undefined;
  }
};

export const useVendorProductsManager = () => {
  const token = useSelector((state: any) => state?.auth?.token) as
    | string
    | null
    | undefined;

  const vendorId = useMemo(() => extractUserIdFromToken(token), [token]);

  const [page, setPage] = useState(1);

  const {
    data: productsResponse,
    isLoading: isProductsLoading,
    error: productsError,
  } = useVendorProducts(vendorId, page, ITEMS_PER_PAGE);

  const { data: categories = [], isLoading: isCategoriesLoading } =
    useVendorCategories();

  const createMutation = useCreateVendorProduct();
  const updateMutation = useUpdateVendorProduct();
  const deleteMutation = useDeleteVendorProduct();
  const replenishMutation = useReplenishProductStock();
  const adjustMutation = useAdjustProductStock();
  const uploadMutation = useUploadFile();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formState, setFormState] =
    useState<ProductFormState>(INITIAL_FORM_STATE);
  const [formError, setFormError] = useState<string | null>(null);

  const openCreateModal = () => {
    setEditingProduct(null);
    setFormState(INITIAL_FORM_STATE);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormState({
      title: product.title,
      priceRub: (product.price / 100).toString(),
      stock: String(product.availableStock ?? 0),
      categoryId: product.categoryId || "",
      description: product.description || "",
      mainImage: product.mainImage || "",
      weight: product.weight ? String(product.weight) : "",
      length: product.length ? String(product.length) : "",
      width: product.width ? String(product.width) : "",
      height: product.height ? String(product.height) : "",
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormError(null);
  };

  const updateField = <K extends keyof ProductFormState>(
    field: K,
    value: ProductFormState[K],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handlePageChange = (nextPage: number) => {
    const totalPages = productsResponse?.meta?.totalPages ?? 1;
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
  };

    const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormError(null);

    const fileValidation = productImageFileSchema.safeParse({
      type: file.type,
      size: file.size,
    });

    if (!fileValidation.success) {
      setFormError(
        fileValidation.error.issues[0]?.message ||
          "Некорректный файл изображения",
      );
      e.target.value = "";
      return;
    }

    try {
      const response = await uploadMutation.mutateAsync({
        file,
        folder: "products",
      });
      if (response?.url) {
        updateField("mainImage", response.url);
      }
    } catch (err: any) {
      setFormError(err?.message || "Не удалось загрузить изображение");
    } finally {
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const validation = productFormSchema.safeParse({
      title: formState.title,
      categoryId: formState.categoryId || undefined,
      priceRub: formState.priceRub.replace(",", "."),
      stock: formState.stock.trim() === "" ? 0 : formState.stock,
      description: formState.description || undefined,
      mainImage: formState.mainImage || undefined,
      weight: formState.weight.trim() === "" ? 0 : formState.weight,
      length: formState.length.trim() === "" ? 0 : formState.length,
      width: formState.width.trim() === "" ? 0 : formState.width,
      height: formState.height.trim() === "" ? 0 : formState.height,
    });

    if (!validation.success) {
      setFormError(
        validation.error.issues[0]?.message ||
          "Проверьте правильность заполнения полей товара",
      );
      return;
    }

    const valid = validation.data;
    const priceInCents = Math.round(valid.priceRub * 100);
    const parsedStock = valid.stock;

    const payload = {
      title: valid.title,
      price: priceInCents,
      categoryId: valid.categoryId || null,
      description: valid.description || null,
      mainImage: valid.mainImage || null,
      weight: valid.weight,
      length: valid.length,
      width: valid.width,
      height: valid.height,
    };

    try {
      if (editingProduct) {
        await updateMutation.mutateAsync({
          id: editingProduct.id,
          payload,
        });

        if (parsedStock !== editingProduct.availableStock) {
          try {
            await adjustMutation.mutateAsync({
              productId: editingProduct.id,
              exactAmount: parsedStock,
            });
          } catch (stockErr: any) {
            if (stockErr?.message?.includes("not found") && parsedStock > 0) {
              await replenishMutation.mutateAsync({
                productId: editingProduct.id,
                amount: parsedStock,
              });
            } else {
              throw stockErr;
            }
          }
        }
      } else {
        const createdProduct = await createMutation.mutateAsync(payload);

        if (parsedStock > 0 && createdProduct?.id) {
          await replenishMutation.mutateAsync({
            productId: createdProduct.id,
            amount: parsedStock,
          });
        }
        setPage(1);
      }

      closeModal();
    } catch (err: any) {
      setFormError(err?.message || "Ошибка при сохранении товара");
    }
  };

  const handleDeleteProduct = async (product: Product) => {
    const confirmed = window.confirm(
      `Удалить товар «${product.title}»? Это действие нельзя отменить.`,
    );
    if (!confirmed) return;

    try {
      await deleteMutation.mutateAsync(product.id);
      const currentItemsCount = productsResponse?.data?.length ?? 0;
      if (currentItemsCount === 1 && page > 1) {
        setPage((prev) => prev - 1);
      }
    } catch (err: any) {
      window.alert(err?.message || "Не удалось удалить товар");
    }
  };

  return {
    products: productsResponse?.data ?? [],
    meta: productsResponse?.meta,
    categories,
    isLoading: isProductsLoading || isCategoriesLoading,
    productsError,
    isModalOpen,
    editingProduct,
    formState,
    formError,
    isUploadingImage: uploadMutation.isPending,
    isSaving:
      createMutation.isPending ||
      updateMutation.isPending ||
      replenishMutation.isPending ||
      adjustMutation.isPending,
    isDeleting: deleteMutation.isPending,
    openCreateModal,
    openEditModal,
    closeModal,
    updateField,
    handlePageChange,
    handleImageFileChange,
    handleSubmit,
    handleDeleteProduct,
  };
};
