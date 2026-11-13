import { useVendorBilling } from "../../features/vendor-billing/model/use-vendor-billing";
import { VendorPayoutCard } from "../../features/vendor-billing/ui/vendor-payout.card";

const DICTIONARY = {
  header: {
    title: "Финансовый кабинет ремесленника",
    subtitle:
      "Контролируйте доступный баланс, замороженные средства по активным заказам и оформляйте вывод.",
  },
  states: {
    loading: "Загрузка баланса мастерской...",
    errorPrefix: "Ошибка при загрузке баланса: ",
    unknownError: "Неизвестная ошибка",
  },
};

export const VendorBillingPage = () => {
  const {
    availableRub,
    heldRub,
    canWithdraw,
    isLoading,
    balanceError,
    amountRubInput,
    actionError,
    actionSuccess,
    isSubmitting,
    handleAmountChange,
    handleFillMaxAmount,
    handlePayoutSubmit,
  } = useVendorBilling();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <h1 className="text-xl font-bold text-stone-900">
          {DICTIONARY.header.title}
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          {DICTIONARY.header.subtitle}
        </p>
      </div>

      {isLoading && (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.states.loading}
        </div>
      )}

      {balanceError && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
          {DICTIONARY.states.errorPrefix}
          {(balanceError as Error)?.message || DICTIONARY.states.unknownError}
        </div>
      )}

      {!isLoading && !balanceError && (
        <VendorPayoutCard
          availableRub={availableRub}
          heldRub={heldRub}
          canWithdraw={canWithdraw}
          amountRubInput={amountRubInput}
          actionError={actionError}
          actionSuccess={actionSuccess}
          isSubmitting={isSubmitting}
          onAmountChange={handleAmountChange}
          onFillMax={handleFillMaxAmount}
          onSubmit={handlePayoutSubmit}
        />
      )}
    </div>
  );
};
