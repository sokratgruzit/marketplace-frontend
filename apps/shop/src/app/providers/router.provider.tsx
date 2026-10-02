import {
  createBrowserRouter,
  RouterProvider,
  RouteObject,
  Navigate,
} from "react-router-dom";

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
    listDesc: "Защищенный роут: Просмотр списка активных арбитражей",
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
// HIGH-FIDELITY ROUTE COMPONENTS (PRODUCTION DOMAIN WORKSPACE SLOTS)
// -------------------------------------------------------------------------------------------------

const CatalogPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">{DICTIONARY.catalog.title}</h1>
    <p className="text-sm text-stone-500">{DICTIONARY.catalog.desc}</p>
  </div>
);

const ProductDetailPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">{DICTIONARY.product.title}</h1>
    <p className="text-sm text-stone-500">{DICTIONARY.product.desc}</p>
  </div>
);

const CartPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">{DICTIONARY.cart.title}</h1>
    <p className="text-sm text-stone-500">{DICTIONARY.cart.desc}</p>
  </div>
);

const OrdersListPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.orders.listTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.orders.listDesc}</p>
  </div>
);

const OrderDetailPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.orders.detailTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.orders.detailDesc}</p>
  </div>
);

const NotificationsPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.notifications.title}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.notifications.desc}</p>
  </div>
);

const DisputesListPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.disputes.listTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.disputes.listDesc}</p>
  </div>
);

const DisputeDetailPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.disputes.detailTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.disputes.detailDesc}</p>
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

const VendorBillingPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.vendor.billingTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.vendor.billingDesc}</p>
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
    element: <CatalogPage />,
  },
  {
    path: "catalog",
    element: <CatalogPage />,
  },
  {
    path: "product/:id",
    element: <ProductDetailPage />,
  },
  // --- Core Protected Customer Operations Space ---
  {
    path: "cart",
    element: <CartPage />,
  },
  {
    path: "profile/orders",
    element: <OrdersListPage />,
  },
  {
    path: "profile/orders/:id",
    element: <OrderDetailPage />,
  },
  {
    path: "profile/notifications",
    element: <NotificationsPage />,
  },
  {
    path: "profile/disputes",
    element: <DisputesListPage />,
  },
  {
    path: "profile/disputes/:id",
    element: <DisputeDetailPage />,
  },
  // --- Restricted Vendor Command Center Boundaries ---
  {
    path: "dashboard/products",
    element: <VendorProductsPage />,
  },
  {
    path: "dashboard/billing",
    element: <VendorBillingPage />,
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
