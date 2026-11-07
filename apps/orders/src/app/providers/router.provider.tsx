import {
  createBrowserRouter,
  RouterProvider,
  RouteObject,
  Navigate,
} from "react-router-dom";

import { OrdersListPage } from "../../pages/orders-list";

const DICTIONARY = {
  orders: {
    listTitle: "История моих заказов",
    listDesc: "Защищенный роут: GET /orders. Отмена: POST /orders/:id/cancel",
    detailTitle: "Детали заказа #",
    detailDesc: "Защищенный роут: GET /orders/:id. Связка: Открытие спора",
  },
  disputes: {
    listTitle: "Рекламации и открытые споры",
    listDesc: "Защищенный роут: Просмотр списка active арбитражей",
    detailTitle: "Чат арбитража спора",
    detailDesc:
      "Защищенный роут: GET/POST /disputes/:id/messages. Участники: Покупатель, Продавец, Admin",
  },
  vendor: {
    billingTitle: "Финансовый кабинет ремесленника",
    billingDesc:
      "Роль Vendor: GET /billing/balance & Вывод средств: POST /billing/payout",
  },
};

// -------------------------------------------------------------------------------------------------
// HIGH-FIDELITY ROUTE COMPONENTS (PRODUCTION DOMAIN WORKSPACE SLOTS)
// -------------------------------------------------------------------------------------------------

// На место этих заглушек мы позже импортируем ваши реальные страницы с пуллингом
const OrderDetailPage = () => (
  <div className="p-6 text-stone-900 font-sans">
    <h1 className="text-xl font-semibold mb-2">
      {DICTIONARY.orders.detailTitle}
    </h1>
    <p className="text-sm text-stone-500">{DICTIONARY.orders.detailDesc}</p>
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

export const ordersRoutes: RouteObject[] = [
  {
    path: "profile/orders",
    element: <OrdersListPage />,
  },
  {
    path: "profile/orders/:id",
    element: <OrderDetailPage />,
  },
  {
    path: "profile/disputes",
    element: <DisputesListPage />,
  },
  {
    path: "profile/disputes/:id",
    element: <DisputeDetailPage />,
  },
  {
    path: "dashboard/billing",
    element: <VendorBillingPage />,
  },
];

/**
 * Провайдер роутера для автономного запуска модуля orders в dev-режиме
 */
export const AppRouterProvider = () => {
  const localRouter = createBrowserRouter([
    ...ordersRoutes,
    {
      path: "*",
      element: <Navigate to="/profile/orders" replace />,
    },
  ]);

  return <RouterProvider router={localRouter} />;
};

export default AppRouterProvider;
