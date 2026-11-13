import { FormEvent } from "react";
import { CategoryTreeNode } from "../model/use-admin-categories";

const DICTIONARY = {
  titles: {
    createRoot: "Новая корневая категория",
    createSubcategory: "Новая подкатегория",
  },
  fields: {
    nameLabel: "Название категории *",
    namePlaceholder: "Например: Авторская керамика",
    parentLabel: "Родительская категория",
    rootOption: "Корневая категория (верхний уровень)",
    descriptionLabel: "Описание категории",
    descriptionPlaceholder: "Краткое описание товаров в этом разделе...",
  },
  buttons: {
    cancel: "Отмена",
    submit: "Создать категорию",
    submitting: "Создание...",
  },
};

interface CategoryFormModalProps {
  isOpen: boolean;
  rootCategories: CategoryTreeNode[];
  name: string;
  parentId: string;
  description: string;
  formError: string | null;
  isSaving: boolean;
  onNameChange: (val: string) => void;
  onParentChange: (val: string) => void;
  onDescriptionChange: (val: string) => void;
  onClose: () => void;
  onSubmit: (e: FormEvent) => void;
}

export const CategoryFormModal = ({
  isOpen,
  rootCategories,
  name,
  parentId,
  description,
  formError,
  isSaving,
  onNameChange,
  onParentChange,
  onDescriptionChange,
  onClose,
  onSubmit,
}: CategoryFormModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5">
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <h2 className="text-lg font-bold text-stone-900">
            {parentId
              ? DICTIONARY.titles.createSubcategory
              : DICTIONARY.titles.createRoot}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-400 hover:text-stone-700 text-xl leading-none"
          >
            ×
          </button>
        </div>

        {formError && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {formError}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {DICTIONARY.fields.nameLabel}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder={DICTIONARY.fields.namePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {DICTIONARY.fields.parentLabel}
            </label>
            <select
              value={parentId}
              onChange={(e) => onParentChange(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm text-stone-900 bg-white focus:outline-none focus:border-stone-900"
            >
              <option value="">{DICTIONARY.fields.rootOption}</option>
              {rootCategories.map((root) => (
                <option key={root.id} value={root.id}>
                  {root.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-stone-700 mb-1">
              {DICTIONARY.fields.descriptionLabel}
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => onDescriptionChange(e.target.value)}
              placeholder={DICTIONARY.fields.descriptionPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm text-stone-900 focus:outline-none focus:border-stone-900"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-stone-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2 rounded-xl border border-stone-200 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              {DICTIONARY.buttons.cancel}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium disabled:opacity-50"
            >
              {isSaving
                ? DICTIONARY.buttons.submitting
                : DICTIONARY.buttons.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
