import { Link } from "react-router-dom";
import { useShopSelector } from "../../app/store/hooks";
import {
  AddToCartButton,
  ClearCartButton,
  CheckoutForm,
} from "../../features/cart";

const DICTIONARY = {
  empty: {
    title: "Ваша корзина пуста",
    desc: "Добавьте товары из каталога ручной работы, чтобы оформить заказ.",
    action: "Перейти к покупкам",
  },
  title: "Корзина покупателя",
  priceLabels: {
    price: "Цена:",
  },
  specs: {
    currency: "RUB",
  },
};

export const CartPage = () => {
  const items = useShopSelector((state) => state.cart?.items ?? []);

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-stone-50 px-4 font-sans">
        <div className="max-w-md w-full text-center bg-white border border-stone-200 rounded-2xl p-8 shadow-xs">
          <div className="w-16 h-16 bg-stone-50 text-stone-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              xmlns="http://w3.org"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
              />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-stone-900 mb-1">
            {DICTIONARY.empty.title}
          </h1>
          <p className="text-sm text-stone-500 mb-5">{DICTIONARY.empty.desc}</p>
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center px-5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-xl transition-all shadow-xs cursor-pointer"
          >
            {DICTIONARY.empty.action}
          </Link>
        </div>
      </div>
    );
  }

  // Расчет суммарной стоимости в копейках/центах для передачи в фичу формы чекаута
  const subtotalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const formatMoney = (amountInCents: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: DICTIONARY.specs.currency,
      minimumFractionDigits: 0,
    }).format(amountInCents / 100);
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans pb-24 select-none">
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-6 md:pt-10 w-full">
        <div className="flex items-center justify-between gap-4 mb-6 border-b border-stone-200 pb-4">
          <h1 className="text-xl md:text-2xl font-black text-stone-900 tracking-tight">
            {DICTIONARY.title}
          </h1>
          <ClearCartButton />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start w-full">
          {/* Левая колонка: Список позиций в корзине */}
          <div className="lg:col-span-2 flex flex-col gap-4 w-full">
            {items.map((item) => (
              <div
                key={item.productId}
                className="bg-white border border-stone-200 rounded-2xl p-4 flex gap-4 items-center shadow-xs"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-stone-50 border border-stone-100 rounded-xl overflow-hidden flex items-center justify-center shrink-0 p-2">
                  {item.mainImage ? (
                    <img
                      src={item.mainImage}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <span className="text-[9px] font-bold text-stone-400 tracking-wider uppercase">
                      N/A
                    </span>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-stone-900 truncate leading-snug mb-0.5">
                      {item.title}
                    </h2>
                    <p className="text-xs font-semibold text-stone-400">
                      {DICTIONARY.priceLabels.price}{" "}
                      <span className="text-stone-700 font-bold">
                        {formatMoney(item.price)}
                      </span>
                    </p>
                  </div>

                  {/* Внедряем нашу фичу управления прямо в ячейку товара */}
                  <div className="w-full md:w-36 shrink-0">
                    <AddToCartButton
                      product={{
                        id: item.productId,
                        title: item.title,
                        price: item.price,
                        vendorId: item.vendorId,
                        mainImage: item.mainImage,
                        availableStock: item.availableStock,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Правая колонка: Изолированная FSD фича чекаута со встроенной DaData и интеграцией с БД */}
          <div className="flex flex-col gap-5 w-full sticky top-24">
            <CheckoutForm subtotalPrice={subtotalPrice} />
          </div>
        </div>
      </main>
    </div>
  );
};
