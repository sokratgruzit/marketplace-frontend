import { useClearCart } from "@marketplace-frontend/api";
import { useShopDispatch, useShopSelector } from "../../../app/store/hooks";
import { clearCart } from "../../../app/store/cart.slice";

const DICTIONARY = {
  clearAction: "Очистить корзину",
};

export const ClearCartButton = () => {
  const dispatch = useShopDispatch();
  const { mutate: syncClearCart } = useClearCart();

  const authState = useShopSelector((state: any) => state.auth);
  const isCustomer =
    (authState?.status === "authenticated" || Boolean(authState?.token)) &&
    (authState?.user?.role || authState?.role) === "customer";

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(clearCart());

    if (isCustomer) {
      syncClearCart();
    }
  };

  return (
    <button
      type="button"
      onClick={handleClear}
      className="inline-flex h-9 items-center justify-center px-4 border border-stone-200 hover:border-stone-300 bg-white hover:bg-stone-50 text-stone-600 font-bold text-xs rounded-xl transition-all shadow-xs cursor-pointer select-none active:scale-[0.99]"
    >
      <svg
        xmlns="http://w3.org"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-4 h-4 mr-1.5 text-stone-400"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
      </svg>
      {DICTIONARY.clearAction}
    </button>
  );
};
