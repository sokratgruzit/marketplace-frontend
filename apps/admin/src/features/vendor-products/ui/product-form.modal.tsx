import { ChangeEvent, FormEvent } from "react";
import { Category, Product } from "@marketplace-frontend/api";
import { ProductFormState } from "../model/use-vendor-products-manager";

const DICTIONARY = {
  modal: {
    editTitle: "Редактировать товар",
    createTitle: "Новое изделие",
    closeButton: "Закрыть",
  },
  image: {
    sectionLabel: "Фотография изделия",
    previewAlt: "Превью товара",
    emptyPlaceholder: "Нет фото",
    uploadingBtn: "Загрузка в S3...",
    selectFileBtn: "Выбрать файл (до 5 МБ)",
    hint: "JPG, PNG или WebP. Загружается напрямую в хранилище.",
  },
  fields: {
    titleLabel: "Название *",
    titlePlaceholder: "Например: Керамическая кружка ручной работы",
    categoryLabel: "Категория",
    noCategoryOption: "Без категории",
    priceLabel: "Цена (₽) *",
    pricePlaceholder: "2500",
    stockLabel: "Количество в наличии (шт.) *",
    stockPlaceholder: "5",
    descriptionLabel: "Описание изделия",
    descriptionPlaceholder: "Материалы, уход, особенности изготовления...",
  },
  shipping: {
    sectionTitle: "Параметры для расчёта доставки (Почта России)",
    weightLabel: "Вес (г)",
    weightPlaceholder: "450",
    lengthLabel: "Длина (см)",
    lengthPlaceholder: "15",
    widthLabel: "Ширина (см)",
    widthPlaceholder: "12",
    heightLabel: "Высота (см)",
    heightPlaceholder: "10",
  },
  actions: {
    cancel: "Отмена",
    saving: "Сохранение...",
    saveChanges: "Сохранить изменения",
    createProduct: "Создать товар",
  },
};

interface ProductFormModalProps {
  isOpen: boolean;
  editingProduct: Product | null;
  categories: Category[];
  formState: ProductFormState;
  formError: string | null;
  isUploadingImage: boolean;
  isSaving: boolean;
  onClose: () => void;
  onUpdateField: <K extends keyof ProductFormState>(
    field: K,
    value: ProductFormState[K],
  ) => void;
  onImageFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent) => void;
}

export const ProductFormModal = ({
  isOpen,
  editingProduct,
  categories,
  formState,
  formError,
  isUploadingImage,
  isSaving,
  onClose,
  onUpdateField,
  onImageFileChange,
  onSubmit,
}: ProductFormModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs p-4 font-sans">
      <div className="bg-white border border-stone-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200">
          <h2 className="text-lg font-bold text-stone-900">
            {editingProduct
              ? DICTIONARY.modal.editTitle
              : DICTIONARY.modal.createTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-sm font-medium px-2 py-1 rounded-lg"
          >
            {DICTIONARY.modal.closeButton}
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-5">
          {formError && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
              {formError}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
              {DICTIONARY.image.sectionLabel}
            </label>
            <div className="flex items-center gap-4">
              {formState.mainImage ? (
                <img
                  src={formState.mainImage}
                  alt={DICTIONARY.image.previewAlt}
                  className="w-20 h-20 rounded-xl object-cover border border-stone-200 bg-stone-50"
                />
              ) : (
                <div className="w-20 h-20 rounded-xl border border-dashed border-stone-300 bg-stone-50 flex items-center justify-center text-xs text-stone-400 text-center px-1">
                  {DICTIONARY.image.emptyPlaceholder}
                </div>
              )}

              <div className="flex-1 space-y-2">
                <label className="inline-flex items-center px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer transition-colors">
                  <span>
                    {isUploadingImage
                      ? DICTIONARY.image.uploadingBtn
                      : DICTIONARY.image.selectFileBtn}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onImageFileChange}
                    disabled={isUploadingImage || isSaving}
                    className="sr-only"
                  />
                </label>
                <p className="text-xs text-stone-400">
                  {DICTIONARY.image.hint}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                {DICTIONARY.fields.titleLabel}
              </label>
              <input
                type="text"
                required
                value={formState.title}
                onChange={(e) => onUpdateField("title", e.target.value)}
                placeholder={DICTIONARY.fields.titlePlaceholder}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                {DICTIONARY.fields.categoryLabel}
              </label>
              <select
                value={formState.categoryId}
                onChange={(e) => onUpdateField("categoryId", e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-stone-900"
              >
                <option value="">{DICTIONARY.fields.noCategoryOption}</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                {DICTIONARY.fields.priceLabel}
              </label>
              <input
                type="number"
                step="0.01"
                min="1"
                required
                value={formState.priceRub}
                onChange={(e) => onUpdateField("priceRub", e.target.value)}
                placeholder={DICTIONARY.fields.pricePlaceholder}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                {DICTIONARY.fields.stockLabel}
              </label>
              <input
                type="number"
                step="1"
                min="0"
                required
                value={formState.stock}
                onChange={(e) => onUpdateField("stock", e.target.value)}
                placeholder={DICTIONARY.fields.stockPlaceholder}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              {DICTIONARY.fields.descriptionLabel}
            </label>
            <textarea
              rows={3}
              value={formState.description}
              onChange={(e) => onUpdateField("description", e.target.value)}
              placeholder={DICTIONARY.fields.descriptionPlaceholder}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
            />
          </div>
          <div className="pt-2 border-t border-stone-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-3">
              {DICTIONARY.shipping.sectionTitle}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-stone-600 mb-1">
                  {DICTIONARY.shipping.weightLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formState.weight}
                  onChange={(e) => onUpdateField("weight", e.target.value)}
                  placeholder={DICTIONARY.shipping.weightPlaceholder}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">
                  {DICTIONARY.shipping.lengthLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formState.length}
                  onChange={(e) => onUpdateField("length", e.target.value)}
                  placeholder={DICTIONARY.shipping.lengthPlaceholder}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">
                  {DICTIONARY.shipping.widthLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formState.width}
                  onChange={(e) => onUpdateField("width", e.target.value)}
                  placeholder={DICTIONARY.shipping.widthPlaceholder}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs text-stone-600 mb-1">
                  {DICTIONARY.shipping.heightLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  value={formState.height}
                  onChange={(e) => onUpdateField("height", e.target.value)}
                  placeholder={DICTIONARY.shipping.heightPlaceholder}
                  className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2 rounded-xl border border-stone-300 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              {DICTIONARY.actions.cancel}
            </button>
            <button
              type="submit"
              disabled={isSaving || isUploadingImage}
              className="px-5 py-2 rounded-xl bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 disabled:opacity-50"
            >
              {isSaving
                ? DICTIONARY.actions.saving
                : editingProduct
                  ? DICTIONARY.actions.saveChanges
                  : DICTIONARY.actions.createProduct}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
