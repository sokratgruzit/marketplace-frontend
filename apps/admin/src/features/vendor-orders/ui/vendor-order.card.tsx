import { OrderResponse } from "@marketplace-frontend/api";

const DICTIONARY = {
  statuses: {
    pending: "Ожидает оплаты",
    payment_pending: "Оплата в процессе",
    paid: "Оплачен · Требует сборки",
    confirmed: "Подтверждён · Готов к отправке",
    shipped: "Отправлен (Почта России)",
    delivered: "Доставлен покупателю",
    cancelled: "Отменён",
  },
  address: {
    missing: "Адрес не указан",
    housePrefix: "д.",
    apartmentPrefix: "кв.",
    recipientLabel: "Адрес получателя: ",
  },
  header: {
    orderPrefix: "Заказ #",
    createdAtPrefix: "Оформлен: ",
    revenueLabel: "Ваша выручка по заказу",
  },
  items: {
    sectionTitle: "Состав отправления",
    photoPlaceholder: "Фото",
    quantityUnit: "шт.",
  },
  tracking: {
    label: "Трек-номер Почты России (РПО)",
    placeholder: "Например: 80081234567890",
  },
  actions: {
    updating: "Обновление...",
    confirm: "Принять в сборку",
    shipping: "Отправка...",
    ship: "Передать в доставку",
    saving: "Сохранение...",
    deliver: "Отметить доставленным",
  },
  currency: "₽",
};

interface VendorOrderCardProps {
  order: OrderResponse;
  trackingValue: string;
  isUpdating: boolean;
  onTrackingChange: (orderId: string, value: string) => void;
  onConfirm: (orderId: string) => void;
  onShip: (order: OrderResponse) => void;
  onDeliver: (orderId: string) => void;
}

const STATUS_BADGE_MAP: Record<
  OrderResponse["status"],
  { label: string; className: string }
> = {
  pending: {
    label: DICTIONARY.statuses.pending,
    className: "bg-stone-100 text-stone-700 border-stone-200",
  },
  payment_pending: {
    label: DICTIONARY.statuses.payment_pending,
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  paid: {
    label: DICTIONARY.statuses.paid,
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  confirmed: {
    label: DICTIONARY.statuses.confirmed,
    className: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  shipped: {
    label: DICTIONARY.statuses.shipped,
    className: "bg-purple-50 text-purple-700 border-purple-200",
  },
  delivered: {
    label: DICTIONARY.statuses.delivered,
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  cancelled: {
    label: DICTIONARY.statuses.cancelled,
    className: "bg-red-50 text-red-700 border-red-200",
  },
};

const formatAddress = (addr?: Record<string, any>): string => {
  if (!addr) return DICTIONARY.address.missing;
  const parts = [
    addr.postalCode,
    addr.region,
    addr.city,
    addr.street,
    addr.house ? `${DICTIONARY.address.housePrefix} ${addr.house}` : null,
    addr.apartment
      ? `${DICTIONARY.address.apartmentPrefix} ${addr.apartment}`
      : null,
  ].filter(Boolean);

  const recipient = [addr.fullName || addr.name, addr.phone]
    .filter(Boolean)
    .join(" · ");

  if (parts.length === 0 && !recipient) {
    return JSON.stringify(addr);
  }

  return [parts.join(", "), recipient].filter(Boolean).join(" — ");
};

export const VendorOrderCard = ({
  order,
  trackingValue,
  isUpdating,
  onTrackingChange,
  onConfirm,
  onShip,
  onDeliver,
}: VendorOrderCardProps) => {
  const badge = STATUS_BADGE_MAP[order.status] || {
    label: order.status,
    className: "bg-stone-100 text-stone-700 border-stone-200",
  };

  const displayTotalRub = (order.vendorTotal ?? order.totalPrice) / 100;

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-stone-100">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-base font-bold text-stone-900">
              {DICTIONARY.header.orderPrefix}
              {order.id.slice(0, 8).toUpperCase()}
            </span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${badge.className}`}
            >
              {badge.label}
            </span>
          </div>
          <p className="text-xs text-stone-400 mt-1">
            {DICTIONARY.header.createdAtPrefix}
            {new Date(order.createdAt).toLocaleString("ru-RU", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-xs text-stone-400">
            {DICTIONARY.header.revenueLabel}
          </p>
          <p className="text-lg font-bold text-stone-900">
            {displayTotalRub.toLocaleString("ru-RU", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}{" "}
            {DICTIONARY.currency}
          </p>
        </div>
      </div>
      <div className="space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
          {DICTIONARY.items.sectionTitle}
        </p>
        <div className="divide-y divide-stone-100 border border-stone-100 rounded-xl overflow-hidden">
          {(order.items || []).map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 p-3 bg-stone-50/40"
            >
              <div className="flex items-center gap-3 min-w-0">
                {item.productImage ? (
                  <img
                    src={item.productImage}
                    alt={item.productTitle}
                    className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-lg border border-stone-200 bg-stone-100 flex items-center justify-center text-[10px] text-stone-400 shrink-0">
                    {DICTIONARY.items.photoPlaceholder}
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-900 truncate">
                    {item.productTitle}
                  </p>
                  <p className="text-xs text-stone-500">
                    {(item.price / 100).toLocaleString("ru-RU")}{" "}
                    {DICTIONARY.currency} × {item.quantity}{" "}
                    {DICTIONARY.items.quantityUnit}
                  </p>
                </div>
              </div>

              <div className="text-sm font-semibold text-stone-900 whitespace-nowrap">
                {((item.price * item.quantity) / 100).toLocaleString("ru-RU")}{" "}
                {DICTIONARY.currency}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-3.5 text-xs text-stone-700">
        <span className="font-semibold text-stone-900">
          {DICTIONARY.address.recipientLabel}
        </span>
        {formatAddress(order.shippingAddress)}
      </div>

      <div className="pt-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex-1 max-w-md">
          <label className="block text-xs font-medium text-stone-600 mb-1">
            {DICTIONARY.tracking.label}
          </label>
          <input
            type="text"
            value={trackingValue}
            disabled={
              isUpdating ||
              order.status === "delivered" ||
              order.status === "cancelled"
            }
            onChange={(e) => onTrackingChange(order.id, e.target.value)}
            placeholder={DICTIONARY.tracking.placeholder}
            className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm text-stone-900 bg-white disabled:bg-stone-100 disabled:text-stone-500 focus:outline-none focus:border-stone-900"
          />
        </div>

        <div className="flex items-center gap-2.5 flex-wrap md:self-end">
          {order.status === "paid" && (
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onConfirm(order.id)}
              className="px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-sm font-medium text-stone-800 disabled:opacity-50 transition-colors"
            >
              {isUpdating
                ? DICTIONARY.actions.updating
                : DICTIONARY.actions.confirm}
            </button>
          )}

          {(order.status === "paid" || order.status === "confirmed") && (
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onShip(order)}
              className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium disabled:opacity-50 transition-colors"
            >
              {isUpdating
                ? DICTIONARY.actions.shipping
                : DICTIONARY.actions.ship}
            </button>
          )}

          {order.status === "shipped" && (
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => onDeliver(order.id)}
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium disabled:opacity-50 transition-colors"
            >
              {isUpdating
                ? DICTIONARY.actions.saving
                : DICTIONARY.actions.deliver}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
