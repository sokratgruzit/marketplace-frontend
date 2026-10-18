import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useShopSelector, useShopDispatch } from "../../app/store/hooks";
import { clearCart } from "../../app/store/cart.slice";
import { useCreateOrder } from "@marketplace-frontend/api";
import { AddToCartButton, ClearCartButton } from "../../features/cart";

const DICTIONARY = {
  empty: {
    title: "Ваша корзина пуста",
    desc: "Добавьте товары из каталога ручной работы, чтобы оформить заказ.",
    action: "Перейти к покупкам",
  },
  title: "Корзина покупателя",
  itemsCount: "Всего товаров:",
  priceLabels: {
    price: "Цена:",
    subtotal: "Стоимость товаров:",
    shipping: "Доставка:",
    free: "Бесплатно",
    total: "Итого к оплате:",
  },
  checkoutForm: {
    title: "Оформление заказа",
    addressLabel: "Адрес доставки (Регион, Город, Улица, Дом)",
    addressPlaceholder: "Введите точный адрес для отправки мастером...",
    pickupLabel: "Пункт самовывоза (Если применимо)",
    pickupPlaceholder: "Укажите адрес мастерской для самовывоза...",
    submitButton: "Оформить заказ",
    processingButton: "Создаем заказ...",
    errorTitle: "Ошибка оформления:",
  },
  specs: {
    currency: "RUB",
    pieces: "шт.",
  },
};

export const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useShopDispatch();
  const items = useShopSelector((state) => state.cart.items);
  const {
    mutateAsync: createOrder,
    isPending,
    error: mutationError,
  } = useCreateOrder();

  // Локальный стейт для сбора jsonb-адресов под требования схемы бэкенда
  const [address, setAddress] = useState("");
  const [pickup, setPickup] = useState("");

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

  // Расчет суммарной стоимости в копейках/центах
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

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isPending) return;

    try {
      // Формируем payload в строгом соответствии с req.body контроллера бэкенда
      const payload = {
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
        shippingAddress: { fullAddress: address.trim() },
        pickupAddress: { location: pickup.trim() },
      };

      const response = await createOrder(payload);

      if (response.success) {
        dispatch(clearCart()); // Сбрасываем кэш корзины в Redux после создания записи в БД
        navigate("/profile/orders"); // Перенаправляем покупателя в историю заказов Хоста
      }
    } catch (err) {
      // Исключение обработает TanStack Query и выведет ошибку в mutationError
    }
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
                        mainImage: item.mainImage,
                        availableStock: item.availableStock,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Правая колонка: Калькуляция и форма оформления заказа */}
          <div className="flex flex-col gap-5 w-full sticky top-24">
            <form
              onSubmit={handleCheckout}
              className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-5"
            >
              <h2 className="text-base font-black text-stone-900 tracking-tight border-b border-stone-100 pb-3">
                {DICTIONARY.checkoutForm.title}
              </h2>

              {/* Поле ввода физического адреса для сохранения в jsonb по схеме orders */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                  {DICTIONARY.checkoutForm.addressLabel}
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={DICTIONARY.checkoutForm.addressPlaceholder}
                  className="w-full text-sm text-stone-800 p-3 border border-stone-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl outline-hidden resize-none bg-stone-50/30 transition-all placeholder-stone-400"
                />
              </div>

              {/* Поле ввода адреса самовывоза для сохранения в jsonb по схеме orders */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                  {DICTIONARY.checkoutForm.pickupLabel}
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder={DICTIONARY.checkoutForm.pickupPlaceholder}
                  className="w-full h-11 px-3 text-sm text-stone-800 border border-stone-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl outline-hidden bg-stone-50/30 transition-all placeholder-stone-400"
                />
              </div>

              {/* Сводный блок расчетов стоимости */}
              <div className="flex flex-col gap-2.5 border-t border-b border-stone-100 py-4 text-sm font-medium text-stone-500">
                <div className="flex justify-between gap-4">
                  <span>{DICTIONARY.priceLabels.subtotal}</span>
                  <span className="text-stone-900 font-semibold">
                    {formatMoney(subtotalPrice)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>{DICTIONARY.priceLabels.shipping}</span>
                  <span className="text-emerald-600 font-bold uppercase tracking-wide text-xs flex items-center">
                    {DICTIONARY.priceLabels.free}
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-t border-stone-100 pt-3 mt-1 items-baseline">
                  <span className="text-stone-900 font-bold">
                    {DICTIONARY.priceLabels.total}
                  </span>
                  <span className="text-xl md:text-2xl font-black text-stone-900 tracking-tight">
                    {formatMoney(subtotalPrice)}
                  </span>
                </div>
              </div>

              {/* Вывод непредвиденных серверных исключений мутации */}
              {mutationError && (
                <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-xl leading-relaxed">
                  {DICTIONARY.checkoutForm.errorTitle} {mutationError.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full h-12 bg-brand-600 hover:bg-brand-700 disabled:bg-stone-100 text-white disabled:text-stone-400 font-bold text-sm tracking-wide rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center select-none active:scale-[0.99] disabled:pointer-events-none disabled:border disabled:border-stone-200"
              >
                {isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-stone-400 border-t-transparent rounded-full animate-spin" />
                    <span>{DICTIONARY.checkoutForm.processingButton}</span>
                  </div>
                ) : (
                  DICTIONARY.checkoutForm.submitButton
                )}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};
