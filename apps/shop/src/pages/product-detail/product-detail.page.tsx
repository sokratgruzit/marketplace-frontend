import { useParams, Link } from "react-router-dom";
import { useProduct } from "@marketplace-frontend/api";
import { AddToCartButton } from "../../features/cart";

const DICTIONARY = {
  loading: "Загрузка параметров товара...",
  notFound: {
    title: "Товар не найден",
    description:
      "Возможно, изделие было удалено продавцом или ссылка содержит ошибку.",
    backButton: "Вернуться на главную",
  },
  navigation: {
    back: "Назад в каталог",
  },
  meta: {
    vendorId: "ID Продавца:",
    noImage: "Нет изображения",
  },
  stock: {
    available: "В наличии:",
    pieces: "шт.",
    empty: "Нет в наличии",
  },
  sections: {
    description: "Описание товара",
    logistics: "Логистические характеристики",
  },
  specs: {
    weight: "Вес брутто:",
    length: "Длина упаковки:",
    width: "Ширина упаковки:",
    height: "Высота упаковки:",
    unitWeight: "г",
    unitLength: "см",
  },
};

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, error } = useProduct(id);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm font-medium text-stone-500">
            {DICTIONARY.loading}
          </span>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4 font-sans">
        <div className="max-w-md w-full text-center bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <h1 className="text-base font-bold text-stone-900 mb-1">
            {DICTIONARY.notFound.title}
          </h1>
          <p className="text-sm text-stone-500 mb-4">
            {DICTIONARY.notFound.description}
          </p>
          <Link
            to="/"
            className="inline-flex h-9 items-center justify-center px-4 bg-stone-900 hover:bg-stone-800 text-white font-medium text-sm rounded-lg transition-colors cursor-pointer"
          >
            {DICTIONARY.notFound.backButton}
          </Link>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    minimumFractionDigits: 0,
  }).format(product.price / 100);

  const isAvailable = product.availableStock > 0;

  return (
    <div className="min-h-screen bg-stone-50 font-sans pb-16 select-none touch-action-manipulation">
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 transition-colors"
        >
          <svg
            xmlns="http://w3.org"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
            stroke="currentColor"
            className="w-3.5 h-3.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
          </svg>
          {DICTIONARY.navigation.back}
        </Link>
      </div>

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 w-full">
        <div className="w-full bg-white border border-stone-200 rounded-2xl overflow-hidden aspect-square flex items-center justify-center p-6 md:p-12 shadow-xs group">
          {product.mainImage ? (
            <img
              src={product.mainImage}
              alt={product.title}
              className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-300"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-stone-300 group-hover:text-stone-400 transition-colors">
              <svg
                xmlns="http://w3.org"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1}
                stroke="currentColor"
                className="w-20 h-20"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.125 0 0 0 1.5-1.125V11.25c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125ZM16.5 7.5h.008v.008H16.5V7.5Z"
                />
              </svg>
              <span className="text-xs font-semibold tracking-wide uppercase">
                {DICTIONARY.meta.noImage}
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-6 w-full">
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-stone-900 tracking-tight leading-tight mb-1">
              {product.title}
            </h1>
            <p className="text-xs font-medium text-stone-400">
              {DICTIONARY.meta.vendorId}{" "}
              <span className="text-stone-600 font-mono">
                {product.vendorId}
              </span>
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-2xl md:text-3xl font-black text-stone-900 tracking-tight">
                {formattedPrice}
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-2 h-2 rounded-full ${isAvailable ? "bg-emerald-500 animate-pulse" : "bg-stone-300"}`}
                />
                <span
                  className={`text-xs font-bold uppercase tracking-wider ${isAvailable ? "text-emerald-600" : "text-stone-400"}`}
                >
                  {isAvailable
                    ? `${DICTIONARY.stock.available} ${product.availableStock} ${DICTIONARY.stock.pieces}`
                    : DICTIONARY.stock.empty}
                </span>
              </div>
            </div>

            {/* Внедрение универсальной фичи-кнопки со встроенным инкрементом, декрементом и сбросом */}
            <AddToCartButton product={product} />
          </div>

          {product.description && (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-xs">
              <h2 className="text-sm font-bold text-stone-900 tracking-wide uppercase mb-2">
                {DICTIONARY.sections.description}
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}

          <div className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-xs">
            <h2 className="text-sm font-bold text-stone-900 tracking-wide uppercase mb-3">
              {DICTIONARY.sections.logistics}
            </h2>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm border-t border-stone-100 pt-3">
              <div className="text-stone-400 font-medium">
                {DICTIONARY.specs.weight}
              </div>
              <div className="text-stone-800 font-semibold text-right">
                {product.weight} {DICTIONARY.specs.unitWeight}
              </div>

              <div className="text-stone-400 font-medium border-t border-stone-50 pt-2">
                {DICTIONARY.specs.length}
              </div>
              <div className="text-stone-800 font-semibold text-right border-t border-stone-50 pt-2">
                {product.length} {DICTIONARY.specs.unitLength}
              </div>

              <div className="text-stone-400 font-medium border-t border-stone-50 pt-2">
                {DICTIONARY.specs.width}
              </div>
              <div className="text-stone-800 font-semibold text-right border-t border-stone-50 pt-2">
                {product.width} {DICTIONARY.specs.unitLength}
              </div>

              <div className="text-stone-400 font-medium border-t border-stone-50 pt-2">
                {DICTIONARY.specs.height}
              </div>
              <div className="text-stone-800 font-semibold text-right border-t border-stone-50 pt-2">
                {product.height} {DICTIONARY.specs.unitLength}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
