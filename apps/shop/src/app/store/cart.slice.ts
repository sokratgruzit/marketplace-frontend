import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  productId: string;
  title: string;
  price: number; // Стоимость в копейках/центах
  mainImage: string | null;
  quantity: number;
  vendorId: string;
  availableStock: number; // Храним лимит склада для UI-валидации (+/-)
}

export interface CartState {
  items: CartItem[];
  isHydrated: boolean;
}

const initialState: CartState = {
  items: [],
  isHydrated: false,
};

/**
 * Production-grade Redux Slice for Shopping Cart State Management.
 * Manages item accumulation, quantity boundaries mapping to warehouse limits,
 * and structural cache flushes under strict FSD ecosystem standards.
 */
export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Гидратация корзины из базы данных при загрузке приложения
    setCartItems: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
      state.isHydrated = true;
    },

    // Добавление товара или инкремент количества
    addItem: (state, action: PayloadAction<Omit<CartItem, "quantity">>) => {
      const existingItem = state.items.find(
        (item) => item.productId === action.payload.productId,
      );

      if (existingItem) {
        // Защита: не даем заказать больше, чем есть физически на складе
        if (existingItem.quantity < existingItem.availableStock) {
          existingItem.quantity += 1;
        }
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },

    // Обновление количества (ввод вручную или через кнопки +/-)
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; quantity: number }>,
    ) => {
      const item = state.items.find(
        (i) => i.productId === action.payload.productId,
      );
      if (item) {
        // Зажимаем количество между 1 и физическим остатком склада
        item.quantity = Math.max(
          1,
          Math.min(action.payload.quantity, item.availableStock),
        );
      }
    },

    // Полное удаление одного товара из корзины
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload,
      );
    },

    // Полная очистка корзины
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { setCartItems, addItem, updateQuantity, removeItem, clearCart } =
  cartSlice.actions;
export const cartReducer = cartSlice.reducer;
