import { Category, PaginationMeta, Product } from "@marketplace-frontend/api";

const DICTIONARY = {
  empty: {
    title: "У вас пока нет добавленных изделий",
    description:
      "Нажмите «Добавить товар», чтобы разместить первое изделие на витрине.",
  },
  columns: {
    product: "Товар",
    category: "Категория",
    price: "Цена",
    stock: "Остаток",
    dimensions: "Габариты / Вес",
    actions: "Действия",
  },
  labels: {
    noCategory: "Без категории",
    noPhoto: "Нет фото",
    dash: "—",
    currency: "₽",
    piecesUnit: "шт.",
    gramsUnit: "г",
    cmUnit: "см",
  },
  actions: {
    edit: "Изменить",
    delete: "Удалить",
  },
  pagination: {
    pagePrefix: "Страница ",
    ofSeparator: " из ",
    totalPrefix: " · Всего: ",
    prevButton: "← Назад",
    nextButton: "Вперёд →",
  },
};

interface VendorProductsTableProps {
  products: Product[];
  categories: Category[];
  meta?: PaginationMeta;
  isDeleting: boolean;
  onPageChange: (page: number) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const VendorProductsTable = ({
  products,
  categories,
  meta,
  isDeleting,
  onPageChange,
  onEdit,
  onDelete,
}: VendorProductsTableProps) => {
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  if (products.length === 0) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
        <p className="text-sm font-medium text-stone-900 mb-1">
          {DICTIONARY.empty.title}
        </p>
        <p className="text-xs text-stone-500">{DICTIONARY.empty.description}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50/70 text-xs font-semibold uppercase tracking-wider text-stone-500">
              <th className="py-3.5 px-5">{DICTIONARY.columns.product}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.category}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.price}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.stock}</th>
              <th className="py-3.5 px-4">{DICTIONARY.columns.dimensions}</th>
              <th className="py-3.5 px-5 text-right">
                {DICTIONARY.columns.actions}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-sm">
            {products.map((product) => {
              const categoryName = product.categoryId
                ? categoryMap.get(product.categoryId) || DICTIONARY.labels.dash
                : DICTIONARY.labels.noCategory;

              return (
                <tr
                  key={product.id}
                  className="hover:bg-stone-50/60 transition-colors"
                >
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3.5">
                      {product.mainImage ? (
                        <img
                          src={product.mainImage}
                          alt={product.title}
                          className="w-12 h-12 rounded-xl object-cover border border-stone-200 bg-stone-50 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl border border-stone-200 bg-stone-100 flex items-center justify-center text-[10px] text-stone-400 shrink-0">
                          {DICTIONARY.labels.noPhoto}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold text-stone-900 truncate max-w-xs">
                          {product.title}
                        </p>
                        <p className="text-xs text-stone-400 truncate max-w-xs">
                          /{product.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 text-stone-600">{categoryName}</td>

                  <td className="py-3.5 px-4 font-semibold text-stone-900 whitespace-nowrap">
                    {(product.price / 100).toLocaleString("ru-RU", {
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 2,
                    })}{" "}
                    {DICTIONARY.labels.currency}
                  </td>

                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        product.availableStock > 0
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-stone-100 text-stone-600 border border-stone-200"
                      }`}
                    >
                      {product.availableStock} {DICTIONARY.labels.piecesUnit}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 text-xs text-stone-500 whitespace-nowrap">
                    {product.weight > 0
                      ? `${product.weight} ${DICTIONARY.labels.gramsUnit}`
                      : DICTIONARY.labels.dash}{" "}
                    · {product.length || 0}×{product.width || 0}×
                    {product.height || 0} {DICTIONARY.labels.cmUnit}
                  </td>

                  <td className="py-3.5 px-5 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium text-stone-700 hover:bg-stone-100 transition-colors"
                    >
                      {DICTIONARY.actions.edit}
                    </button>
                    <button
                      type="button"
                      disabled={isDeleting}
                      onClick={() => onDelete(product)}
                      className="px-3 py-1.5 rounded-lg border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 transition-colors"
                    >
                      {DICTIONARY.actions.delete}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {meta && meta.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-3.5 border-t border-stone-200 bg-stone-50/50 text-xs text-stone-600">
          <div>
            {DICTIONARY.pagination.pagePrefix}
            <span className="font-semibold text-stone-900">{meta.page}</span>
            {DICTIONARY.pagination.ofSeparator}
            <span className="font-semibold text-stone-900">
              {meta.totalPages}
            </span>
            {DICTIONARY.pagination.totalPrefix}
            <span className="font-semibold text-stone-900">{meta.total}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={meta.page <= 1}
              onClick={() => onPageChange(meta.page - 1)}
              className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              {DICTIONARY.pagination.prevButton}
            </button>
            <button
              type="button"
              disabled={meta.page >= meta.totalPages}
              onClick={() => onPageChange(meta.page + 1)}
              className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-40 disabled:pointer-events-none transition-colors"
            >
              {DICTIONARY.pagination.nextButton}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
