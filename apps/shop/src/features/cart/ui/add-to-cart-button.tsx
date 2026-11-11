import { useAddToCart } from "@marketplace-frontend/api";
import { useShopDispatch, useShopSelector } from "../../../app/store/hooks";
import {
  addItem,
  updateQuantity,
  removeItem,
} from "../../../app/store/cart.slice";

const DICTIONARY = {
  actions: {
    add: "Добавить в корзину",
    ended: "Товар закончился",
  },
};

interface AddToCartButtonProps {
  product: {
    id: string;
    title: string;
    price: number;
    vendorId: string;
    mainImage: string | null;
    availableStock: number;
  };
}

export const AddToCartButton = ({ product }: AddToCartButtonProps) => {
  const dispatch = useShopDispatch();
  const { mutate: syncAddToCart } = useAddToCart();

  const authState = useShopSelector((state: any) => state.auth);
  const isCustomer =
    (authState?.status === "authenticated" || Boolean(authState?.token)) &&
    (authState?.user?.role || authState?.role) === "customer";

  const cartItem = useShopSelector((state) =>
    state.cart?.items?.find((item) => item.productId === product.id),
  );

  const isAvailable = product.availableStock > 0;

  const handleInitialClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAvailable) return;

    dispatch(
      addItem({
        productId: product.id,
        title: product.title,
        price: product.price,
        mainImage: product.mainImage,
        availableStock: product.availableStock,
        vendorId: product.vendorId,
      }),
    );

    if (isCustomer) {
      syncAddToCart({ productId: product.id, quantity: 1 });
    }
  };

  const handleIncrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) return;

    if (cartItem.quantity < product.availableStock) {
      dispatch(
        updateQuantity({
          productId: product.id,
          quantity: cartItem.quantity + 1,
        }),
      );

      if (isCustomer) {
        syncAddToCart({ productId: product.id, quantity: 1 });
      }
    }
  };

  const handleDecrement = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cartItem) return;

    if (cartItem.quantity > 1) {
      dispatch(
        updateQuantity({
          productId: product.id,
          quantity: cartItem.quantity - 1,
        }),
      );
    } else {
      dispatch(removeItem(product.id));
    }

    if (isCustomer) {
      syncAddToCart({ productId: product.id, quantity: -1 });
    }
  };

  if (!isAvailable) {
    return (
      <button
        type="button"
        disabled
        className="w-full h-11 md:h-12 rounded-xl text-sm font-bold tracking-wide bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200 flex items-center justify-center gap-2"
      >
        {DICTIONARY.actions.ended}
      </button>
    );
  }

  if (cartItem) {
    return (
      <div className="w-full h-11 md:h-12 flex items-center justify-between border border-stone-300 bg-stone-100 rounded-xl overflow-hidden shadow-xs px-2">
        <button
          type="button"
          onClick={handleDecrement}
          className="w-10 h-full flex items-center justify-center text-stone-600 hover:text-stone-900 active:scale-95 transition-all text-xl font-bold cursor-pointer"
        >
          &minus;
        </button>
        <span className="text-sm font-extrabold text-stone-800 min-w-8 text-center select-none">
          {cartItem.quantity}
        </span>
        <button
          type="button"
          onClick={handleIncrement}
          disabled={cartItem.quantity >= product.availableStock}
          className="w-10 h-full flex items-center justify-center text-stone-600 hover:text-stone-900 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all text-xl font-bold cursor-pointer"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={handleInitialClick}
      className="w-full h-11 md:h-12 rounded-xl text-sm font-bold tracking-wide bg-brand-600 hover:bg-brand-700 active:scale-[0.99] text-white transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
    >
      <svg
        xmlns="http://w3.org"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-5 h-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
        />
      </svg>
      {DICTIONARY.actions.add}
    </button>
  );
};
