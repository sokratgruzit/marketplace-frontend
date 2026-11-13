import { useState, FormEvent } from "react";
import {
  useVendorBalance,
  useRequestVendorPayout,
} from "@marketplace-frontend/api";

const DICTIONARY = {
  errors: {
    invalidAmount: "Укажите корректную сумму вывода в рублях",
    exceedsBalance: "Сумма вывода превышает доступный баланс",
    payoutFailed: "Не удалось выполнить вывод средств",
  },
  success: {
    payoutCompleted: "Заявка на вывод средств успешно выполнена",
  },
};

export const useVendorBilling = () => {
  const { data: wallet, isLoading, error: balanceError } = useVendorBalance();

  const payoutMutation = useRequestVendorPayout();

  const [amountRubInput, setAmountRubInput] = useState("");
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const availableCents = wallet?.balance ?? 0;
  const heldCents = wallet?.heldBalance ?? 0;

  const availableRub = availableCents / 100;
  const heldRub = heldCents / 100;

  const handleAmountChange = (value: string) => {
    setAmountRubInput(value);
    if (actionError) setActionError(null);
    if (actionSuccess) setActionSuccess(null);
  };

  const handleFillMaxAmount = () => {
    if (availableCents <= 0) return;
    setAmountRubInput((availableCents / 100).toString());
    setActionError(null);
    setActionSuccess(null);
  };

  const handlePayoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setActionSuccess(null);

    const parsedRub = Number(amountRubInput.replace(",", "."));
    if (!Number.isFinite(parsedRub) || parsedRub <= 0) {
      setActionError(DICTIONARY.errors.invalidAmount);
      return;
    }

    const amountInCents = Math.round(parsedRub * 100);
    if (amountInCents <= 0) {
      setActionError(DICTIONARY.errors.invalidAmount);
      return;
    }

    if (amountInCents > availableCents) {
      setActionError(DICTIONARY.errors.exceedsBalance);
      return;
    }

    try {
      await payoutMutation.mutateAsync({ amount: amountInCents });
      setAmountRubInput("");
      setActionSuccess(DICTIONARY.success.payoutCompleted);
    } catch (err: any) {
      setActionError(
        err?.response?.data?.error ||
          err?.message ||
          DICTIONARY.errors.payoutFailed,
      );
    }
  };

  return {
    availableRub,
    heldRub,
    canWithdraw: availableCents > 0,
    isLoading,
    balanceError,
    amountRubInput,
    actionError,
    actionSuccess,
    isSubmitting: payoutMutation.isPending,
    handleAmountChange,
    handleFillMaxAmount,
    handlePayoutSubmit,
  };
};
