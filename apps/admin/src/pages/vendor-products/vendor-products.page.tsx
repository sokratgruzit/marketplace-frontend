import { useVendorProductsManager } from "../../features/vendor-products/model/use-vendor-products-manager";
import { VendorProductsTable } from "../../features/vendor-products/ui/vendor-products.table";
import { ProductFormModal } from "../../features/vendor-products/ui/product-form.modal";

const DICTIONARY = {
  header: {
    title: "Управление товарами мастера",
    subtitle:
      "Создавайте карточки изделий, загружайте фото и указывайте габариты для доставки.",
    addButton: "+ Добавить товар",
  },
  states: {
    loading: "Загрузка каталога изделий...",
    errorPrefix: "Ошибка при загрузке товаров: ",
    unknownError: "Неизвестная ошибка",
  },
};

export const VendorProductsPage = () => {
  const {
    products,
    meta,
    categories,
    isLoading,
    productsError,
    isModalOpen,
    editingProduct,
    formState,
    formError,
    isUploadingImage,
    isSaving,
    isDeleting,
    openCreateModal,
    openEditModal,
    closeModal,
    updateField,
    handlePageChange,
    handleImageFileChange,
    handleSubmit,
    handleDeleteProduct,
  } = useVendorProductsManager();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-stone-900">
            {DICTIONARY.header.title}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {DICTIONARY.header.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors shrink-0"
        >
          {DICTIONARY.header.addButton}
        </button>
      </div>

      {isLoading && (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.states.loading}
        </div>
      )}

      {productsError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
          {DICTIONARY.states.errorPrefix}
          {(productsError as Error)?.message || DICTIONARY.states.unknownError}
        </div>
      )}

      {!isLoading && !productsError && (
        <VendorProductsTable
          products={products}
          categories={categories}
          meta={meta}
          isDeleting={isDeleting}
          onPageChange={handlePageChange}
          onEdit={openEditModal}
          onDelete={handleDeleteProduct}
        />
      )}

      <ProductFormModal
        isOpen={isModalOpen}
        editingProduct={editingProduct}
        categories={categories}
        formState={formState}
        formError={formError}
        isUploadingImage={isUploadingImage}
        isSaving={isSaving}
        onClose={closeModal}
        onUpdateField={updateField}
        onImageFileChange={handleImageFileChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
