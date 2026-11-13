import { useState, useEffect } from "react";
import { AddressSuggestions } from "react-dadata";
import { useShopSelector, useShopDispatch } from "../../../app/store/hooks";
import { useSelector } from "react-redux";
import { clearCart } from "../../../app/store/cart.slice";
import {
  useCreateOrder,
  useUserAddresses,
  useCreateAddress,
  useOrderDetails,
  usePayInvoice,
} from "@marketplace-frontend/api";
import {
  dadataAddressSchema,
  pickupAddressSchema,
  checkoutSubmitSchema,
} from "../model/checkout.validator";
import "react-dadata/dist/react-dadata.css";

const DICTIONARY = {
  priceLabels: {
    subtotal: "Стоимость товаров:",
    shipping: "Доставка Почтой:",
    calculatingShipping: "Рассчитывается...",
    free: "Бесплатно",
    total: "Итого к оплате:",
  },
  checkoutForm: {
    title: "Оформление заказа",
    savedAddressesLabel: "Выберите адрес доставки Почтой:",
    addNewAddressBtn: "+ Новый адрес доставки",
    backToSavedBtn: "← Выбрать из сохраненных",
    dadataLabel: "Адрес доставки (Город, улица, дом, квартира)",
    dadataPlaceholder: "Начните вводить адрес доставки...",
    saveAddressBtn: "Сохранить этот адрес в профиль",
    savingAddressBtn: "Сохранение...",
    defaultAddressTitle: "Адрес доставки",
    pickupLabel: "Адрес пункта самовывоза мастерской",
    pickupPlaceholder: "Начните вводить адрес мастерской для самовывоза...",
    verifyPickupBtn: "Подтвердить этот адрес мастерской",
    pickupIndexPrefix: "Индекс",
    submitButton: "Оформить заказ",
    processingButton: "Создаем заказ...",
    calculatingButton: "Рассчитываем доставку...",
    payButtonPrefix: "Оплатить",
    payingButton: "Проводим оплату...",
    paymentSuccessBanner: "Заказ успешно оплачен и передан в работу!",
    errorTitle: "Ошибка:",
  },
  errors: {
    orderCancelled:
      "Не удалось рассчитать доставку или забронировать товар. Попробуйте еще раз.",
    selectDeliveryFromList:
      "Необходимо выбрать адрес доставки из выпадающего списка",
    deliveryMissingPostalCode:
      "Выбранный адрес не содержит почтового индекса для Почты России. Укажите дом точнее",
    saveAddressFailed: "Не удалось сохранить адрес",
    bothAddressesNeedPostalCode: "Оба адреса должны содержать почтовый индекс!",
    selectPickupFromList:
      "Необходимо выбрать адрес мастерской из выпадающего списка Дадаты",
    pickupMissingPostalCode:
      "Не удалось определить почтовый индекс мастерской. Пожалуйста, укажите адрес точнее (до номера дома) и выберите его из списка",
    payInvoiceFailed: "Не удалось провести оплату счета",
  },
  specs: {
    currency: "RUB",
    country: "Россия",
    locale: "ru-RU",
  },
};

interface CheckoutFormProps {
  subtotalPrice: number;
}

export const CheckoutForm = ({ subtotalPrice }: CheckoutFormProps) => {
  const dispatch = useShopDispatch();
  const items = useShopSelector((state) => state.cart.items);
  const authStatus = useSelector((state: any) => state.auth.status);

  const { data: addressesData, refetch: refetchAddresses } =
    useUserAddresses(authStatus);
  const { mutateAsync: saveAddressInProfile, isPending: isSavingAddress } =
    useCreateAddress();
  const {
    mutateAsync: createOrderInDb,
    isPending: isCreatingOrder,
    error: orderError,
  } = useCreateOrder();

  const savedAddresses = addressesData?.data || [];

  const [selectedAddressId, setSelectedAddressId] = useState<string>("");
  const [isAddingNew, setIsAddingNew] = useState(false);

  const [dadataValue, setDadataValue] = useState<any>(null);
  const [pickupDadataValue, setPickupDadataValue] = useState<any>(null);
  const [localAddressError, setLocalAddressError] = useState<string | null>(
    DICTIONARY.errors.orderCancelled,
  );

  // Храним ID созданного заказа. Когда он не null — запускается TanStack пуллинг
  const [createdOrderId, setCreatedOrderId] = useState<string | undefined>(
    undefined,
  );

  // Вызываем ваш хук. Благодаря refetchInterval внутри api, он сам пуллит бэк, пока статус "pending"
  const { data: orderDetailsData, refetch: refetchOrderDetails } =
    useOrderDetails(createdOrderId);
  const {
    mutateAsync: payOrderInvoice,
    isPending: isPayingInvoice,
    error: payError,
  } = usePayInvoice();

  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);

  const activeOrder = orderDetailsData?.data;
  const readyInvoiceId = activeOrder?.invoiceId || null;

  // Наблюдатель за результатом работы Саги на бэкенде
  useEffect(() => {
    if (!orderDetailsData?.success || !orderDetailsData?.data) return;

    const order = orderDetailsData.data;

    if (order.status === "cancelled") {
      setLocalAddressError(
        "Не удалось рассчитать доставку или забронировать товар. Попробуйте еще раз.",
      );
      setCreatedOrderId(undefined);
    }

    if (order.status === "paid" || order.status === "confirmed") {
      setIsPaymentSuccess(true);
    }
  }, [orderDetailsData]);

  useEffect(() => {
    if (!addressesData) return;

    if (savedAddresses.length > 0 && !selectedAddressId) {
      const defaultAddr =
        savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
      setSelectedAddressId(defaultAddr.id);
      setIsAddingNew(false);
    } else if (savedAddresses.length === 0) {
      setIsAddingNew(true);
    }
  }, [addressesData]);

  const parseDadataObject = (suggestion: any) => {
    if (!suggestion || !suggestion.data) return null;
    const { data } = suggestion;
    return {
      postalCode: data.postal_code || "",
      country: DICTIONARY.specs.country,
      region: data.region_with_type || data.region || "",
      city: data.city || data.settlement || "",
      street: data.street_with_type || data.street || "",
      house: data.house || "",
      flat: data.flat || data.room || null,
      formattedAddress: suggestion.value,
    };
  };

  const handleSaveNewAddress = async (e: React.MouseEvent) => {
    e.preventDefault();
    setLocalAddressError(null);

    const validation = dadataAddressSchema.safeParse(dadataValue);
    if (!validation.success) {
      setLocalAddressError(
        validation.error.issues[0]?.message ||
          DICTIONARY.errors.selectDeliveryFromList,
      );
      return;
    }

    const structured = parseDadataObject(validation.data);
    if (!structured) {
      setLocalAddressError(DICTIONARY.errors.deliveryMissingPostalCode);
      return;
    }

    try {
      const addressPayload = {
        title: DICTIONARY.checkoutForm.defaultAddressTitle,
        ...structured,
        isDefault: savedAddresses.length === 0,
      };

      const response = await saveAddressInProfile(addressPayload as any);

      if (response.success) {
        await refetchAddresses();
        setSelectedAddressId(response.data.id);
        setIsAddingNew(false);
        setDadataValue(null);
      }
    } catch (err: any) {
      setLocalAddressError(err.message || DICTIONARY.errors.saveAddressFailed);
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isCreatingOrder || isAddingNew || createdOrderId) return;
    setLocalAddressError(null);

    const activeAddress = savedAddresses.find(
      (a) => a.id === selectedAddressId,
    );
    const structuredPickup = parseDadataObject(pickupDadataValue);

    const validation = checkoutSubmitSchema.safeParse({
      selectedAddressId,
      deliveryPostalCode: activeAddress?.postalCode,
      pickupPostalCode: structuredPickup?.postalCode,
      items: items.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
    });

    if (!validation.success) {
      setLocalAddressError(
        validation.error.issues[0]?.message ||
          DICTIONARY.errors.bothAddressesNeedPostalCode,
      );
      return;
    }

    if (!activeAddress) return;

    try {
      const orderPayload = {
        items: items.map((item) => ({
          productId: item.productId,
          vendorId: item.vendorId,
          title: item.title,
          mainImage: item.mainImage,
          price: item.price,
          quantity: item.quantity,
          weight: (item as any).weight || 500,
          length: (item as any).length || 15,
          width: (item as any).width || 15,
          height: (item as any).height || 15,
          isFragile: (item as any).isFragile || false,
        })),
        totalPrice: subtotalPrice,
        shippingAddress: activeAddress,
        pickupAddress: structuredPickup || { location: null },
      };

      const response = await createOrderInDb(orderPayload as any);

      if (response.success && response.data?.id) {
        dispatch(clearCart());
        setCreatedOrderId(response.data.id);
      }
    } catch (err) {}
  };

  const handleVerifyPickupAddress = (e: React.MouseEvent) => {
    e.preventDefault();
    setLocalAddressError(null);

    const validation = pickupAddressSchema.safeParse(pickupDadataValue);
    if (!validation.success) {
      setLocalAddressError(
        validation.error.issues[0]?.message ||
          DICTIONARY.errors.selectPickupFromList,
      );
      return;
    }

    const postalCode = validation.data.data.postal_code;

    setPickupDadataValue({
      ...pickupDadataValue,
      value: `[${DICTIONARY.checkoutForm.pickupIndexPrefix}: ${postalCode}] ${pickupDadataValue.value}`,
      data: {
        ...pickupDadataValue.data,
        postal_code: postalCode,
      },
    });
  };

  const handlePayInvoice = async () => {
    if (!readyInvoiceId || isPayingInvoice) return;
    setLocalAddressError(null);

    try {
      const response = await payOrderInvoice(readyInvoiceId);
      if (response.success) {
        setIsPaymentSuccess(true);
        await refetchOrderDetails();
      }
    } catch (err: any) {
      setLocalAddressError(err.message || DICTIONARY.errors.payInvoiceFailed);
    }
  };

  const formatMoney = (amountInCents: number) => {
    return new Intl.NumberFormat(DICTIONARY.specs.locale, {
      style: "currency",
      currency: DICTIONARY.specs.currency,
      minimumFractionDigits: 0,
    }).format(amountInCents / 100);
  };

  // Получаем динамическую стоимость доставки, если Сага её уже посчитала
  const currentShippingCost = activeOrder?.shippingCost ?? null;
  // Итоговая сумма: берем finalAmount из бэка или считаем локально
  const finalTotalAmount =
    activeOrder?.finalAmount ?? subtotalPrice + (currentShippingCost ?? 0);

  return (
    <form
      onSubmit={handleCheckoutSubmit}
      className="bg-white border border-stone-200 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col gap-5"
    >
      <h2 className="text-base font-black text-stone-900 tracking-tight border-b border-stone-100 pb-3">
        {DICTIONARY.checkoutForm.title}
      </h2>

      {/* РЕЖИМ 1: Выбор адреса из уже существующих в профиле пользователя */}
      {savedAddresses.length > 0 && (
        <div className="flex flex-col gap-2">
          {!isAddingNew ? (
            <>
              <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
                {DICTIONARY.checkoutForm.savedAddressesLabel}
              </label>
              <select
                value={selectedAddressId}
                onChange={(e) => setSelectedAddressId(e.target.value)}
                className="w-full h-11 px-3 text-sm text-stone-800 border border-stone-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl outline-hidden bg-stone-50/50 transition-all cursor-pointer"
              >
                {savedAddresses.map((addr) => (
                  <option key={addr.id} value={addr.id}>
                    {addr.postalCode}, {addr.formattedAddress}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => setIsAddingNew(true)}
                className="text-left text-xs font-bold text-brand-600 hover:text-brand-700 mt-1 cursor-pointer transition-colors"
              >
                {DICTIONARY.checkoutForm.addNewAddressBtn}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsAddingNew(false)}
              className="text-left text-xs font-bold text-stone-500 hover:text-stone-800 cursor-pointer transition-colors mb-2"
            >
              {DICTIONARY.checkoutForm.backToSavedBtn}
            </button>
          )}
        </div>
      )}

      {/* РЕЖИМ 2: Одно умное поле ввода с изоляцией выпадающего оверлея от скролла страницы через инлайн-классы Tailwind */}
      {isAddingNew && (
        <div className="flex flex-col gap-4 border-l-2 border-brand-500 pl-3 md:pl-4 transition-all">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
              {DICTIONARY.checkoutForm.dadataLabel}
            </label>

            <AddressSuggestions
              token={import.meta.env.VITE_DADATA_API_KEY}
              value={dadataValue}
              onChange={setDadataValue}
              containerClassName="relative w-full z-30"
              suggestionsClassName="absolute left-0 right-0 top-full mt-1 z-50 bg-white border border-stone-200 rounded-xl shadow-lg max-h-48 overflow-y-auto text-sm text-stone-800"
              inputProps={{
                placeholder: DICTIONARY.checkoutForm.dadataPlaceholder,
                className:
                  "w-full h-11 px-3 text-sm text-stone-800 border border-stone-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl outline-hidden bg-stone-50/30 transition-all placeholder-stone-400",
              }}
            />
          </div>

          {localAddressError && (
            <div className="p-2.5 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-xl leading-relaxed">
              {localAddressError}
            </div>
          )}

          <button
            type="button"
            onClick={handleSaveNewAddress}
            disabled={isSavingAddress}
            className="w-full h-10 border border-brand-200 hover:border-brand-300 bg-brand-50 hover:bg-brand-100/80 disabled:bg-stone-50 text-brand-700 disabled:text-stone-400 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center select-none active:scale-[0.99]"
          >
            {isSavingAddress
              ? DICTIONARY.checkoutForm.savingAddressBtn
              : DICTIONARY.checkoutForm.saveAddressBtn}
          </button>
        </div>
      )}

      {/* ВТОРОЙ УМНЫЙ ИНПУТ: Адрес пункта самовывоза мастерской со своей независимой DaData */}
      <div className="flex flex-col gap-1.5 border-t border-stone-100 pt-4">
        <label className="text-xs font-bold text-stone-500 uppercase tracking-wide">
          {DICTIONARY.checkoutForm.pickupLabel}
        </label>

        <AddressSuggestions
          token={import.meta.env.VITE_DADATA_API_KEY}
          value={pickupDadataValue}
          onChange={setPickupDadataValue}
          containerClassName="relative w-full z-20"
          suggestionsClassName="absolute left-0 right-0 top-full mt-1 z-50 bg-white border border-stone-200 rounded-xl shadow-lg max-h-48 overflow-y-auto text-sm text-stone-800"
          inputProps={{
            placeholder: DICTIONARY.checkoutForm.pickupPlaceholder,
            className:
              "w-full h-11 px-3 text-sm text-stone-800 border border-stone-200 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 rounded-xl outline-hidden bg-stone-50/30 transition-all placeholder-stone-400",
          }}
        />

        {/* =========================================================================== */}
        {/* КНОПКА ПОДТВЕРЖДЕНИЯ ИНДЕКСА МАСТЕРСКОЙ (ВПИСАТЬ СЮДА) */}
        {/* =========================================================================== */}
        <button
          type="button"
          onClick={handleVerifyPickupAddress}
          className="w-full h-10 mt-1 border border-stone-200 hover:border-stone-300 bg-stone-50 hover:bg-stone-100 text-stone-700 font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center select-none active:scale-[0.99]"
        >
          {DICTIONARY.checkoutForm.verifyPickupBtn}
        </button>
      </div>

      {/* Расчетные показатели чека */}
      <div className="flex flex-col gap-2.5 border-t border-b border-stone-100 py-4 text-sm font-medium text-stone-500">
        <div className="flex justify-between gap-4">
          <span>{DICTIONARY.priceLabels.subtotal}</span>
          <span className="text-stone-900 font-semibold">
            {formatMoney(subtotalPrice)}
          </span>
        </div>
        <div className="flex justify-between gap-4">
          <span>{DICTIONARY.priceLabels.shipping}</span>
          <span className="text-stone-900 font-semibold">
            {currentShippingCost !== null
              ? formatMoney(currentShippingCost)
              : DICTIONARY.priceLabels.calculatingShipping}
          </span>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone-100 pt-3 mt-1 items-baseline">
          <span className="text-stone-900 font-bold">
            {DICTIONARY.priceLabels.total}
          </span>
          <span className="text-xl md:text-2xl font-black text-stone-900 tracking-tight">
            {formatMoney(finalTotalAmount)}
          </span>
        </div>
      </div>

      {(orderError || payError || localAddressError) && (
        <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-semibold rounded-xl leading-relaxed">
          {DICTIONARY.checkoutForm.errorTitle}{" "}
          {orderError?.message || payError?.message || localAddressError}
        </div>
      )}

      {/* Финальная кнопка чекаута: блокируется также во время активного пуллинга */}
      {isPaymentSuccess ? (
        <div className="w-full p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-sm rounded-xl text-center">
          {DICTIONARY.checkoutForm.paymentSuccessBanner}
        </div>
      ) : readyInvoiceId ? (
        <button
          type="button"
          onClick={handlePayInvoice}
          disabled={isPayingInvoice}
          className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-100 text-white disabled:text-stone-400 font-bold text-sm tracking-wide rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center select-none active:scale-[0.99]"
        >
          {isPayingInvoice ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{DICTIONARY.checkoutForm.payingButton}</span>
            </div>
          ) : (
            `${DICTIONARY.checkoutForm.payButtonPrefix} ${formatMoney(finalTotalAmount)}`
          )}
        </button>
      ) : (
        <button
          type="submit"
          disabled={
            isCreatingOrder ||
            !!createdOrderId ||
            isAddingNew ||
            !selectedAddressId
          }
          className="w-full h-12 bg-brand-600 hover:bg-brand-700 disabled:bg-stone-100 text-white disabled:text-stone-400 font-bold text-sm tracking-wide rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center select-none active:scale-[0.99] disabled:pointer-events-none disabled:border disabled:border-stone-200"
        >
          {isCreatingOrder ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-stone-400 border-t-transparent rounded-full animate-spin" />
              <span>{DICTIONARY.checkoutForm.processingButton}</span>
            </div>
          ) : createdOrderId ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-brand-700">
                {DICTIONARY.checkoutForm.calculatingButton}
              </span>
            </div>
          ) : (
            DICTIONARY.checkoutForm.submitButton
          )}
        </button>
      )}
    </form>
  );
};
