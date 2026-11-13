import {
  useVendorOrdersManager,
  VendorOrderFilter,
} from "../../features/vendor-orders/model/use-vendor-orders-manager";
import { VendorOrderCard } from "../../features/vendor-orders/ui/vendor-order.card";

const DICTIONARY = {
  header: {
    title: "Заказы и отгрузка (Почта России)",
    subtitle:
      "Подтверждайте сборку заказов, вводите трек-номер РПО и меняйте статус доставки.",
    totalPrefix: "Всего заказов: ",
  },
  filters: {
    all: "Все заказы",
    active: "Требуют обработки",
    shipped: "В пути",
    delivered: "Доставлены",
    cancelled: "Отменены",
  },
  states: {
    loading: "Загрузка заказов мастера...",
    errorPrefix: "Ошибка при загрузке заказов: ",
    unknownError: "Неизвестная ошибка",
    emptyTitle: "В этой категории пока нет заказов",
    emptyDescription:
      "Когда покупатели оформят заказ на ваши изделия, он появится здесь.",
  },
};

const FILTER_TABS: Array<{ key: VendorOrderFilter; label: string }> = [
  { key: "all", label: DICTIONARY.filters.all },
  { key: "active", label: DICTIONARY.filters.active },
  { key: "shipped", label: DICTIONARY.filters.shipped },
  { key: "delivered", label: DICTIONARY.filters.delivered },
  { key: "cancelled", label: DICTIONARY.filters.cancelled },
];

export const VendorOrdersPage = () => {
  const {
    orders,
    totalOrdersCount,
    isLoading,
    ordersError,
    statusFilter,
    setStatusFilter,
    actionError,
    updatingOrderId,
    getTrackingInputValue,
    handleTrackingInputChange,
    handleConfirmOrder,
    handleShipOrder,
    handleDeliverOrder,
  } = useVendorOrdersManager();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-xl font-bold text-stone-900">
              {DICTIONARY.header.title}
            </h1>
            <p className="text-sm text-stone-500 mt-1">
              {DICTIONARY.header.subtitle}
            </p>
          </div>
          <div className="text-xs font-medium text-stone-500 bg-stone-100 px-3 py-1.5 rounded-xl self-start sm:self-center">
            {DICTIONARY.header.totalPrefix}
            {totalOrdersCount}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-stone-100">
          {FILTER_TABS.map((tab) => {
            const isActive = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-stone-900 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-stone-200/70"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {actionError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
          {actionError}
        </div>
      )}

      {isLoading && (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.states.loading}
        </div>
      )}

      {ordersError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
          {DICTIONARY.states.errorPrefix}
          {(ordersError as Error)?.message || DICTIONARY.states.unknownError}
        </div>
      )}

      {!isLoading && !ordersError && orders.length === 0 && (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
          <p className="text-sm font-medium text-stone-900 mb-1">
            {DICTIONARY.states.emptyTitle}
          </p>
          <p className="text-xs text-stone-500">
            {DICTIONARY.states.emptyDescription}
          </p>
        </div>
      )}

      {!isLoading && !ordersError && orders.length > 0 && (
        <div className="space-y-4">
          {orders.map((order) => (
            <VendorOrderCard
              key={order.id}
              order={order}
              trackingValue={getTrackingInputValue(order)}
              isUpdating={updatingOrderId === order.id}
              onTrackingChange={handleTrackingInputChange}
              onConfirm={handleConfirmOrder}
              onShip={handleShipOrder}
              onDeliver={handleDeliverOrder}
            />
          ))}
        </div>
      )}
    </div>
  );
};
