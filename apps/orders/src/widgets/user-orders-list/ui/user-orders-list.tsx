import { useOrders } from "@marketplace-frontend/api";
import { OrderCard } from "./order-card";

const LIST_DICTIONARY = {
  loading: "Загрузка истории заказов...",
  empty: "У вас пока нет оформленных заказов",
  error: "Не удалось загрузить список заказов. Пожалуйста, обновите страницу.",
};

export const UserOrdersList = () => {
  // Инициализируем сетевой слой: запрашиваем список всех заказов (GET /orders)
  const { data: response, isLoading, isError } = useOrders();

  const ordersList = response?.data || [];

  // 1. Обработка первичного сетевого лоадера во время запроса к API
  if (isLoading) {
    return (
      <div className="min-h-64 w-full flex flex-col justify-center items-center gap-3">
        <div className="w-9 h-9 rounded-full border-4 border-stone-200 border-t-brand-600 animate-spin" />
        <span className="text-xs font-medium text-stone-500">
          {LIST_DICTIONARY.loading}
        </span>
      </div>
    );
  }

  // 2. Обработка критического сбоя сети или ошибки авторизации бэкенда
  if (isError) {
    return (
      <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs font-semibold leading-relaxed text-center">
        {LIST_DICTIONARY.error}
      </div>
    );
  }

  // 3. Обработка пустого ответа, если у пользователя в базе 0 транзакций
  if (ordersList.length === 0) {
    return (
      <div className="border border-dashed border-stone-200 rounded-2xl p-8 text-center bg-white/40">
        <p className="text-xs font-medium text-stone-400">
          {LIST_DICTIONARY.empty}
        </p>
      </div>
    );
  }

  // 4. Успешный рендеринг: выводим сетку карточек с индивидуальным пуллингом Саги внутри каждой
  return (
    <div className="flex flex-col gap-4">
      {ordersList.map((order) => (
        <OrderCard key={order.id} initialOrder={order} />
      ))}
    </div>
  );
};
