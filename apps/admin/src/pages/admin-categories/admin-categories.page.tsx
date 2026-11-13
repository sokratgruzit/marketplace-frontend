import { useAdminCategories } from "../../features/admin-categories/model/use-admin-categories";
import { AdminCategoriesTable } from "../../features/admin-categories/ui/admin-categories.table";
import { CategoryFormModal } from "../../features/admin-categories/ui/category-form.modal";

const DICTIONARY = {
  header: {
    title: "Управление категориями",
    subtitlePrefix: "Всего категорий и подкатегорий в каталоге: ",
    createButton: "+ Создать категорию",
  },
  states: {
    loading: "Загрузка дерева категорий...",
    errorPrefix: "Ошибка при загрузке категорий: ",
    unknownError: "Неизвестная ошибка",
  },
};

export const AdminCategoriesPage = () => {
  const {
    totalCount,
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
    isSaving,
    setName,
    setParentId,
    setDescription,
    openCreateModal,
    closeModal,
    handleSubmit,
  } = useAdminCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-stone-900">
            {DICTIONARY.header.title}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {DICTIONARY.header.subtitlePrefix}
            <span className="font-semibold text-stone-800">{totalCount}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => openCreateModal("")}
          className="px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition-colors shrink-0"
        >
          {DICTIONARY.header.createButton}
        </button>
      </div>

      {isLoading && (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.states.loading}
        </div>
      )}

      {categoriesError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
          {DICTIONARY.states.errorPrefix}
          {(categoriesError as Error)?.message ||
            DICTIONARY.states.unknownError}
        </div>
      )}

      {!isLoading && !categoriesError && (
        <AdminCategoriesTable
          tree={tree}
          orphanCategories={orphanCategories}
          onAddSubcategory={(targetParentId) => openCreateModal(targetParentId)}
        />
      )}

      <CategoryFormModal
        isOpen={isModalOpen}
        rootCategories={rootCategories}
        name={name}
        parentId={parentId}
        description={description}
        formError={formError}
        isSaving={isSaving}
        onNameChange={setName}
        onParentChange={setParentId}
        onDescriptionChange={setDescription}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </div>
  );
};
