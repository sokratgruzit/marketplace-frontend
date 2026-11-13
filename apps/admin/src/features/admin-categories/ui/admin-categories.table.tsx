import { Category } from "@marketplace-frontend/api";
import { CategoryTreeNode } from "../model/use-admin-categories";

const DICTIONARY = {
  columns: {
    name: "Название и структура",
    slug: "Slug (URL)",
    description: "Описание",
    level: "Уровень",
    actions: "Действия",
  },
  levels: {
    root: "Корневая",
    child: "Подкатегория",
  },
  actions: {
    addSubcategory: "+ Подкатегория",
  },
  empty: {
    title: "Категории ещё не созданы",
    subtitle:
      "Создайте первую корневую категорию (например, «Керамика» или «Дерево»), чтобы мастера могли привязывать к ней товары.",
  },
  noDescription: "—",
};

interface AdminCategoriesTableProps {
  tree: CategoryTreeNode[];
  orphanCategories: Category[];
  onAddSubcategory: (parentId: string) => void;
}

export const AdminCategoriesTable = ({
  tree,
  orphanCategories,
  onAddSubcategory,
}: AdminCategoriesTableProps) => {
  if (tree.length === 0 && orphanCategories.length === 0) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center space-y-2">
        <p className="text-base font-semibold text-stone-900">
          {DICTIONARY.empty.title}
        </p>
        <p className="text-sm text-stone-500 max-w-md mx-auto">
          {DICTIONARY.empty.subtitle}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
              <th className="py-3.5 px-4">{DICTIONARY.columns.name}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.slug}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.description}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.level}</th>
              <th className="py-3.5 px-4 text-right">
                {DICTIONARY.columns.actions}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {tree.map((root) => (
              <>
                <tr
                  key={root.id}
                  className="bg-white hover:bg-stone-50/70 transition-colors"
                >
                  <td className="py-3.5 px-4 font-semibold text-stone-900">
                    {root.name}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs text-stone-500">
                    {root.slug}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-stone-600 max-w-md">
                    {root.description || DICTIONARY.noDescription}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-stone-900 text-white">
                      {DICTIONARY.levels.root}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onAddSubcategory(root.id)}
                      className="px-3 py-1.5 rounded-lg border border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                    >
                      {DICTIONARY.actions.addSubcategory}
                    </button>
                  </td>
                </tr>

                {root.children.map((child) => (
                  <tr
                    key={child.id}
                    className="bg-stone-50/40 hover:bg-stone-50 transition-colors"
                  >
                    <td className="py-3 px-4 pl-9 text-stone-800">
                      <span className="text-stone-400 mr-2">└</span>
                      {child.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs text-stone-500">
                      {child.slug}
                    </td>
                    <td className="py-3 px-4 text-xs text-stone-600 max-w-md">
                      {child.description || DICTIONARY.noDescription}
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700 border border-stone-200">
                        {DICTIONARY.levels.child}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-stone-400">
                      {DICTIONARY.noDescription}
                    </td>
                  </tr>
                ))}
              </>
            ))}

            {orphanCategories.map((cat) => (
              <tr
                key={cat.id}
                className="bg-white hover:bg-stone-50 transition-colors"
              >
                <td className="py-3.5 px-4 text-stone-900">{cat.name}</td>
                <td className="py-3.5 px-4 font-mono text-xs text-stone-500">
                  {cat.slug}
                </td>
                <td className="py-3.5 px-4 text-xs text-stone-600 max-w-md">
                  {cat.description || DICTIONARY.noDescription}
                </td>
                <td className="py-3.5 px-4">
                  <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-stone-100 text-stone-700">
                    {DICTIONARY.levels.child}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right text-xs text-stone-400">
                  {DICTIONARY.noDescription}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
