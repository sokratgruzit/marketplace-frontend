import { FormEvent } from "react";

const DICTIONARY = {
  cards: {
    availableTitle: "Доступно к выводу",
    availableHint: "Средства по доставленным заказам без активных споров",
    heldTitle: "В заморозке (Холд / Эскроу)",
    heldHint: "Разморозятся автоматически после доставки заказа покупателю",
  },
  payout: {
    sectionTitle: "Вывод средств на расчётный счёт / карту",
    sectionSubtitle:
      "Укажите сумму в рублях (за вычетом 15% комиссии платформы). Средства спишутся с доступного баланса.",
    amountLabel: "Сумма вывода (₽)",
    amountPlaceholder: "Например: 1500",
    fillMaxButton: "Вывести всё доступное",
    submitButton: "Вывести средства",
    submittingButton: "Обработка выплаты...",
  },
  currency: "₽",
};

interface VendorPayoutCardProps {
  availableRub: number;
  heldRub: number;
  canWithdraw: boolean;
  amountRubInput: string;
  actionError: string | null;
  actionSuccess: string | null;
  isSubmitting: boolean;
  onAmountChange: (value: string) => void;
  onFillMax: () => void;
  onSubmit: (e: FormEvent) => void;
}

export const VendorPayoutCard = ({
  availableRub,
  heldRub,
  canWithdraw,
  amountRubInput,
  actionError,
  actionSuccess,
  isSubmitting,
  onAmountChange,
  onFillMax,
  onSubmit,
}: VendorPayoutCardProps) => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
          <p className="text-xs font-medium text-stone-500">
            {DICTIONARY.cards.availableTitle}
          </p>
          <p className="text-3xl font-bold text-stone-900 mt-2">
            {availableRub.toLocaleString("ru-RU", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}{" "}
            {DICTIONARY.currency}
          </p>
          <p className="text-xs text-stone-400 mt-2">
            {DICTIONARY.cards.availableHint}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
          <p className="text-xs font-medium text-stone-500">
            {DICTIONARY.cards.heldTitle}
          </p>
          <p className="text-3xl font-bold text-amber-700 mt-2">
            {heldRub.toLocaleString("ru-RU", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })}{" "}
            {DICTIONARY.currency}
          </p>
          <p className="text-xs text-stone-400 mt-2">
            {DICTIONARY.cards.heldHint}
          </p>
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-bold text-stone-900">
            {DICTIONARY.payout.sectionTitle}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            {DICTIONARY.payout.sectionSubtitle}
          </p>
        </div>

        {actionError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-700">
            {actionError}
          </div>
        )}

        {actionSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-700">
            {actionSuccess}
          </div>
        )}

        <form
          onSubmit={onSubmit}
          className="flex flex-col sm:flex-row sm:items-end gap-4"
        >
          <div className="flex-1 max-w-md">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-medium text-stone-700">
                {DICTIONARY.payout.amountLabel}
              </label>
              {canWithdraw && (
                <button
                  type="button"
                  onClick={onFillMax}
                  disabled={isSubmitting}
                  className="text-xs font-medium text-stone-600 hover:text-stone-900 underline"
                >
                  {DICTIONARY.payout.fillMaxButton}
                </button>
              )}
            </div>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              disabled={!canWithdraw || isSubmitting}
              value={amountRubInput}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder={DICTIONARY.payout.amountPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm text-stone-900 bg-white disabled:bg-stone-100 disabled:text-stone-400 focus:outline-none focus:border-stone-900"
            />
          </div>

          <button
            type="submit"
            disabled={!canWithdraw || isSubmitting}
            className="px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium disabled:opacity-40 transition-colors shrink-0"
          >
            {isSubmitting
              ? DICTIONARY.payout.submittingButton
              : DICTIONARY.payout.submitButton}
          </button>
        </form>
      </div>
    </div>
  );
};
