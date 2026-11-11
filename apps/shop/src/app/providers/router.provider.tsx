import {
  createBrowserRouter,
  RouterProvider,
  RouteObject,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { Provider, useStore, useDispatch, useSelector } from "react-redux";
import { useHydratedCart } from "@marketplace-frontend/api";
import { cartReducer, setCartItems } from "../store/cart.slice";
import { shopStore } from "../store";

import { CatalogPage } from "../../pages/catalog";
import { ProductDetailPage } from "../../pages/product-detail";
import { CartPage } from "../../pages/cart";

// Clean Text Layer Dictionary Pattern - Russian layout with clear English technical keys
const DICTIONARY = {
  catalog: {
    title: "Витрина маркетплейса",
    desc: "Публичный роут: GET /catalog/products & GET /catalog/categories",
  },
  product: {
    title: "Карточка товара ручной работы",
    desc: "Публичный роут: Просмотр детальных параметров изделия",
  },
  cart: {
    title: "Корзина покупателя",
    desc: "Защищенный роут: POST/GET/DELETE /cart/items. Оплата: POST /billing/pay",
  },
  orders: {
    listTitle: "История моих заказов",
    listDesc: "Защищенный роут: GET /orders. Отмена: POST /orders/:id/cancel",
    detailTitle: "Детали заказа #",
    detailDesc: "Защищенный роут: GET /orders/:id. Связка: Открытие спора",
  },
  notifications: {
    title: "Центр уведомлений центральный",
    desc: "Защищенный роут: GET /notifications/my. Real-time: SSE stream channel",
  },
  disputes: {
    listTitle: "Рекламации и открытые споры",
    listDesc: "Защищенный роут: Просмотр списка active арбитражей",
    detailTitle: "Чат арбитража спора",
    detailDesc:
      "Защищенный роут: GET/POST /disputes/:id/messages. Участники: Покупатель, Продавец, Admin",
  },
  vendor: {
    productsTitle: "Управление товарами мастера",
    productsDesc:
      "Роль Vendor: POST /catalog/products & Медиа-донор: POST /storage/upload",
    billingTitle: "Финансовый кабинет ремесленника",
    billingDesc:
      "Роль Vendor: GET /billing/balance & Вывод средств: POST /billing/payout",
  },
};

// -------------------------------------------------------------------------------------------------
// HIGH-PERFORMANCE DYNAMIC REDUCER INJECTOR CONTEXT BRIDGE FOR MODULE FEDERATION
// -------------------------------------------------------------------------------------------------
const CartHydrator = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state: any) => state.auth);
  const isHydrated = useSelector((state: any) => state.cart?.isHydrated);

  const isAuthenticated =
    authState?.status === "authenticated" || Boolean(authState?.token);
  const userRole = authState?.user?.role || authState?.role;
  const shouldFetchCart = isAuthenticated && userRole === "customer";

  const { data: hydratedItems } = useHydratedCart(shouldFetchCart);

  useEffect(() => {
    if (hydratedItems && !isHydrated) {
      dispatch(setCartItems(hydratedItems));
    }
  }, [hydratedItems, isHydrated, dispatch]);

  return null;
};

const ShopStoreWrapper = ({ children }: { children: React.ReactNode }) => {
  const hostStore = useStore() as any;
  const [isInjected, setIsInjected] = useState(false);

  useEffect(() => {
    // Если Хост передал свой глобальный стор и у него есть метод инжекта редюсеров
    if (hostStore && typeof hostStore.injectReducer === "function") {
      hostStore.injectReducer("cart", cartReducer);
      setIsInjected(true);
    }
  }, [hostStore]);

  // Если мы запущены внутри Хоста, ждем успешного завершения инжекта редюсера
  if (
    hostStore &&
    typeof hostStore.injectReducer === "function" &&
    !isInjected
  ) {
    return null; // Защита от рендеринга до инициализации секторов памяти Redux
  }

  // Если Хоста нет (автономный запуск в dev-режиме), оборачиваем в локальный shopStore
  if (!hostStore) {
    return (
      <Provider store={shopStore}>
        <CartHydrator />
        {children}
      </Provider>
    );
  }

  return (
    <>
      <CartHydrator />
      {children}
    </>
  );
};

// -------------------------------------------------------------------------------------------------
// HIGH-FIDELITY ROUTE COMPONENTS (PRODUCTION DOMAIN WORKSPACE SLOTS)
// -------------------------------------------------------------------------------------------------

const NotificationsPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.notifications.title}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.notifications.desc}</p>
  </div>
);

const VendorProductsPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.vendor.productsTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.vendor.productsDesc}</p>
  </div>
);

// -------------------------------------------------------------------------------------------------
// EXPOSED ROUTE OBJECTS MAP FOR FEDERATION ARCHITECTURE ENGINE
// -------------------------------------------------------------------------------------------------

/**
 * Clean data matrix array containing all marketplace shop domain routes.
 * Exposed directly via Module Federation under the './shopRouter' asset specifier key.
 */
export const shopRoutes: RouteObject[] = [
  // --- Public Domain Vectors ---
  {
    path: "",
    element: (
      <ShopStoreWrapper>
        <CatalogPage />
      </ShopStoreWrapper>
    ),
  },
  {
    path: "catalog",
    element: (
      <ShopStoreWrapper>
        <CatalogPage />
      </ShopStoreWrapper>
    ),
  },
  {
    path: "product/:id",
    element: (
      <ShopStoreWrapper>
        <ProductDetailPage />
      </ShopStoreWrapper>
    ),
  },
  // --- Core Protected Customer Operations Space ---
  {
    path: "cart",
    element: (
      <ShopStoreWrapper>
        <CartPage />
      </ShopStoreWrapper>
    ),
  },
  {
    path: "profile/notifications",
    element: <NotificationsPage />,
  },
  // --- Restricted Vendor Command Center Boundaries ---
  {
    path: "dashboard/products",
    element: <VendorProductsPage />,
  },
];

/**
 * Core Router provider context wrapper initialized exclusively for standalone developer execution.
 * Invoked straight inside apps/shop/src/app/main.tsx and bypassed natively by the Host orchestrator.
 */
export const AppRouterProvider = () => {
  const localRouter = createBrowserRouter([
    ...shopRoutes,
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={localRouter} />;
};

export default AppRouterProvider;
