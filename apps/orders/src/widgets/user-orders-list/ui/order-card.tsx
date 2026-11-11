import { useState } from "react";
import { Link } from "react-router-dom";
import {
  useOrderDetails,
  useCancelOrder,
  usePayInvoice,
  type OrderResponse,
} from "@marketplace-frontend/api";

const CARD_DICTIONARY = {
  orderNumber: "Заказ №",
  itemsSubtotal: "Товары",
  deliveryAddress: "Адрес доставки:",
  total: "Итого к оплате:",
  shipping: "Доставка Почтой:",
  calculating: "Рассчитываем тариф Почты...",
  payBtn: "Оплатить заказ",
  cancelBtn: "Отменить",
  cancelling: "Отменяется...",
  currency: "RUB",
  paying: "Оплачивается...",
  pcs: "шт.",
  statuses: {
    pending: "Обработка заказа",
    payment_ready: "Ожидает оплаты",
    paid: "Оплачен",
    confirmed: "Подтвержден",
    shipped: "Отправлен",
    delivered: "Доставлен",
    cancelled: "Отменен",
  },
};

interface OrderCardProps {
  initialOrder: OrderResponse;
}

export const OrderCard = ({ initialOrder }: OrderCardProps) => {
  // Локальный стейт для мгновенного визуального переключения при ручной отмене
  const [isLocalCancelling, setIsLocalCancelling] = useState(false);
  const [isAwaitingSettlement, setIsAwaitingSettlement] = useState(false);

  const { data: polledData, refetch: refetchOrderDetails } = useOrderDetails(
    initialOrder.id,
    isAwaitingSettlement || isLocalCancelling,
  );

  const { mutateAsync: cancelOrderInDb } = useCancelOrder();
  const { mutateAsync: payOrderInvoice, isPending: isPaying } = usePayInvoice();

  // Берем свежие данные из пуллинга, если они есть, иначе используем первичные из списка
  const currentOrder = polledData?.success ? polledData.data : initialOrder;
  const orderItems = currentOrder.items ?? initialOrder.items ?? [];
  const totalUnits = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const shippingCost = currentOrder.shippingCost ?? null;
  const invoiceId = currentOrder.invoiceId ?? null;
  const finalTotal =
    currentOrder.finalAmount ?? currentOrder.totalPrice + (shippingCost ?? 0);

  // Функция форматирования копеек в рубли
  const formatMoney = (amountInCents: number) => {
    return new Intl.NumberFormat("ru-RU", {
      style: "currency",
      currency: CARD_DICTIONARY.currency || CARD_DICTIONARY.currency,
      minimumFractionDigits: 0,
    }).format(amountInCents / 100);
  };

  // Форматирование адреса доставки из JSON-объекта заказа
  const formatAddress = (addr?: Record<string, any>) => {
    if (!addr) return null;
    if (typeof addr === "string") return addr;
    const parts = [
      addr.postalCode,
      addr.city,
      addr.street,
      addr.house,
      addr.apartment ? `кв. ${addr.apartment}` : null,
      addr.fullAddress,
    ].filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : null;
  };

  const formattedShippingAddress = formatAddress(currentOrder.shippingAddress);

  // Обработчик ручной отмены заказа пользователем
  const handleCancelClick = async () => {
    if (
      isLocalCancelling ||
      isAwaitingSettlement ||
      currentOrder.status !== "pending"
    )
      return;
    try {
      setIsLocalCancelling(true);
      await cancelOrderInDb(currentOrder.id);
      await refetchOrderDetails();
    } catch (err) {
      setIsLocalCancelling(false);
    }
  };
  // Определяем понятный текстовый статус и стили для отображения пользователю
  const getStatusMeta = () => {
    if (currentOrder.status === "cancelled") {
      return {
        text: CARD_DICTIONARY.statuses.cancelled,
        className: "bg-red-50 text-red-700 border-red-100",
      };
    }
    if (currentOrder.status === "paid") {
      return {
        text: CARD_DICTIONARY.statuses.paid,
        className: "bg-emerald-50 text-emerald-700 border-emerald-100",
      };
    }
    if (currentOrder.status === "pending") {
      if (invoiceId) {
        return {
          text: CARD_DICTIONARY.statuses.payment_ready,
          className:
            "bg-amber-50 text-amber-700 border-amber-100 animate-pulse",
        };
      }
      return {
        text: CARD_DICTIONARY.statuses.pending,
        className: "bg-stone-100 text-stone-600 border-stone-200",
      };
    }
    // Для остальных статусов (confirmed, shipped, delivered) берем дефолтное маппинг-слово
    const statusKey =
      currentOrder.status as keyof typeof CARD_DICTIONARY.statuses;
    return {
      text: CARD_DICTIONARY.statuses[statusKey] || currentOrder.status,
      className: "bg-brand-50 text-brand-700 border-brand-100",
    };
  };

  const statusMeta = getStatusMeta();

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-4 md:p-5 shadow-xs flex flex-col gap-4 transition-all">
      {/* Шапка карточки: Номер заказа, Дата и Статус */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-black text-stone-900 tracking-tight">
            {CARD_DICTIONARY.orderNumber}
            {currentOrder.id.slice(0, 8).toUpperCase()}
          </span>
          <span className="text-xs text-stone-400 font-medium">
            {new Date(currentOrder.createdAt).toLocaleDateString("ru-RU")}
          </span>
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${statusMeta.className}`}
        >
          {statusMeta.text}
        </span>
      </div>

      {/* Состав заказа: Список товаров с фото, названием, количеством и ценой */}
      {orderItems.length > 0 && (
        <div className="flex flex-col gap-2.5">
          {orderItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-stone-50/70 border border-stone-100"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Link
                  to={`/products/${item.productId}`}
                  className="w-12 h-12 rounded-lg bg-white border border-stone-200/80 overflow-hidden shrink-0 flex items-center justify-center"
                >
                  {item.productImage ? (
                    <img
                      src={item.productImage}
                      alt={item.productTitle}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] font-bold text-stone-300">
                      IMG
                    </span>
                  )}
                </Link>
                <div className="flex flex-col min-w-0">
                  <Link
                    to={`/products/${item.productId}`}
                    className="text-xs md:text-sm font-bold text-stone-900 hover:text-brand-600 transition-colors truncate"
                  >
                    {item.productTitle}
                  </Link>
                  <span className="text-xs text-stone-500 font-medium">
                    {formatMoney(item.price)} × {item.quantity}{" "}
                    {CARD_DICTIONARY.pcs}
                  </span>
                </div>
              </div>
              <span className="text-xs md:text-sm font-extrabold text-stone-900 shrink-0">
                {formatMoney(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Адрес доставки */}
      {formattedShippingAddress && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs text-stone-500 px-1">
          <span className="font-semibold text-stone-600">
            {CARD_DICTIONARY.deliveryAddress}
          </span>
          <span className="text-stone-700 font-medium sm:text-right">
            {formattedShippingAddress}
          </span>
        </div>
      )}

      {/* Финансовый блок: Стоимость товаров, Логистика Почты РФ и Итоговая сумма */}
      <div className="flex flex-col gap-2 text-xs md:text-sm font-medium text-stone-500 bg-stone-50/50 rounded-xl p-3 border border-stone-100/60">
        <div className="flex justify-between gap-4">
          <span>
            {CARD_DICTIONARY.itemsSubtotal}
            {totalUnits > 0 ? ` (${totalUnits} ${CARD_DICTIONARY.pcs})` : ""}:
          </span>
          <span className="text-stone-900 font-semibold">
            {formatMoney(currentOrder.totalPrice)}
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span>{CARD_DICTIONARY.shipping}</span>
          <span className="text-stone-900 font-semibold">
            {currentOrder.status === "pending" && shippingCost === null ? (
              <span className="text-brand-600 font-bold animate-pulse">
                {CARD_DICTIONARY.calculating}
              </span>
            ) : shippingCost !== null ? (
              formatMoney(shippingCost)
            ) : (
              "—"
            )}
          </span>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone-100/80 pt-2 mt-1 items-baseline text-sm">
          <span className="text-stone-900 font-bold">
            {CARD_DICTIONARY.total}
          </span>
          <span className="text-base md:text-lg font-black text-stone-900 tracking-tight">
            {formatMoney(finalTotal)}
          </span>
        </div>
      </div>

      {/* Панель управления действиями (Кнопки Оплаты и Отмены) */}
      {currentOrder.status === "pending" && (
        <div className="flex items-center justify-end gap-3 mt-1">
          {/* Кнопка отмены: активна только пока Сага крутится или ждет оплаты */}
          <button
            type="button"
            onClick={handleCancelClick}
            disabled={isLocalCancelling || isAwaitingSettlement || isPaying}
            className="px-4 h-9 border border-stone-200 hover:border-red-200 bg-white hover:bg-red-50 text-stone-500 hover:text-red-600 disabled:text-stone-300 font-bold text-xs rounded-xl transition-all cursor-pointer select-none disabled:pointer-events-none"
          >
            {isLocalCancelling
              ? CARD_DICTIONARY.cancelling
              : CARD_DICTIONARY.cancelBtn}
          </button>

          {/* Кнопка Оплаты: рендерится и активируется строго в момент, когда Сага вернула paymentUrl */}
          {invoiceId && !isLocalCancelling && (
            <button
              type="button"
              disabled={isPaying || isAwaitingSettlement}
              onClick={async () => {
                try {
                  setIsAwaitingSettlement(true);
                  await payOrderInvoice(invoiceId);
                  await refetchOrderDetails();
                } catch (err) {
                  setIsAwaitingSettlement(false);
                }
              }}
              className="px-5 h-9 bg-brand-600 hover:bg-brand-700 disabled:bg-stone-200 text-white font-bold text-xs rounded-xl transition-all shadow-xs cursor-pointer select-none active:scale-[0.98]"
            >
              {isPaying || isAwaitingSettlement
                ? CARD_DICTIONARY.paying
                : CARD_DICTIONARY.payBtn}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
