import {
  createBrowserRouter,
  RouterProvider,
  RouteObject,
  Navigate,
  Outlet,
} from "react-router-dom";
import { useSelector } from "react-redux";
import { VendorLayout } from "../../widgets/vendor-layout/ui/vendor-layout";
import { VendorOverviewPage } from "../../pages/vendor-overview/vendor-overview.page";
import { VendorProductsPage } from "../../pages/vendor-products/vendor-products.page";
import { VendorOrdersPage } from "../../pages/vendor-orders/vendor-orders.page";
import { VendorBillingPage } from "../../pages/vendor-billing/vendor-billing.page";

// Clean Text Layer Dictionary Pattern - Russian layout with clear English technical keys
const DICTIONARY = {
  common: {
    accessDeniedTitle: "Доступ ограничен",
    accessDeniedDesc:
      "У вашей учетной записи недостаточно прав для просмотра этого раздела.",
    backToHome: "Вернуться на витрину",
  },
  vendor: {
    billingTitle: "Финансовый кабинет ремесленника",
    billingDesc:
      "Роль Vendor: GET /billing/balance & Вывод средств: POST /billing/payout",
  },
  admin: {
    overviewTitle: "Пульт администратора маркетплейса",
    overviewDesc:
      "Роль Admin: мониторинг платформы, комиссий и активных споров",
    disputesTitle: "Арбитраж и споры (Диспуты)",
    disputesDesc:
      "Роль Admin: GET/POST /disputes/:id/messages & Вердикт: POST /disputes/:id/resolve",
    categoriesTitle: "Управление категориями каталога",
    categoriesDesc: "Роль Admin: GET/POST /catalog/categories",
  },
};

// -------------------------------------------------------------------------------------------------
// ROLE-BASED ACCESS CONTROL GUARD (READS HOST REDUX AUTH SLICE)
// -------------------------------------------------------------------------------------------------
interface RoleGuardProps {
  allowedRoles: Array<"vendor" | "admin">;
}

const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
  const authState = useSelector((state: any) => state?.auth);
  const userRole = authState?.user?.role || authState?.role;

  // При автономном запуске без Хоста (dev mode) разрешаем просмотр каркаса
  if (!authState) {
    return <Outlet />;
  }

  if (!userRole || !allowedRoles.includes(userRole)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 font-sans">
        <div className="max-w-md w-full bg-white border border-stone-200 rounded-2xl p-6 text-center shadow-xs">
          <h1 className="text-base font-bold text-stone-900 mb-1">
            {DICTIONARY.common.accessDeniedTitle}
          </h1>
          <p className="text-sm text-stone-500">
            {DICTIONARY.common.accessDeniedDesc}
          </p>
        </div>
      </div>
    );
  }

  return <Outlet />;
};

// -------------------------------------------------------------------------------------------------
// HIGH-FIDELITY ROUTE COMPONENTS (DEFAULT STUB WORKSPACE SLOTS)
// -------------------------------------------------------------------------------------------------
const PlaceholderCard = ({ title, desc }: { title: string; desc: string }) => (
  <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 font-sans">
    <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
      <h1 className="text-xl font-bold text-stone-900 mb-2">{title}</h1>
      <p className="text-sm text-stone-500">{desc}</p>
    </div>
  </div>
);

const AdminOverviewPage = () => (
  <PlaceholderCard
    title={DICTIONARY.admin.overviewTitle}
    desc={DICTIONARY.admin.overviewDesc}
  />
);

const AdminDisputesPage = () => (
  <PlaceholderCard
    title={DICTIONARY.admin.disputesTitle}
    desc={DICTIONARY.admin.disputesDesc}
  />
);

const AdminCategoriesPage = () => (
  <PlaceholderCard
    title={DICTIONARY.admin.categoriesTitle}
    desc={DICTIONARY.admin.categoriesDesc}
  />
);

// -------------------------------------------------------------------------------------------------
// EXPOSED ROUTE OBJECTS MAP FOR FEDERATION ARCHITECTURE ENGINE
// -------------------------------------------------------------------------------------------------

/**
 * Clean data matrix array containing all Vendor & Admin workspace routes.
 * Exposed directly via Module Federation under the './adminRouter' asset specifier key.
 */
export const adminRoutes: RouteObject[] = [
  // --- Vendor Workspace Boundaries (Accessible by Vendor & Admin) ---
  {
    path: "vendor",
    element: <RoleGuard allowedRoles={["vendor", "admin"]} />,
    children: [
      {
        element: <VendorLayout />,
        children: [
          {
            path: "",
            element: <VendorOverviewPage />,
          },
          {
            path: "products",
            element: <VendorProductsPage />,
          },
          {
            path: "orders",
            element: <VendorOrdersPage />,
          },
          {
            path: "billing",
            element: <VendorBillingPage />,
          },
        ],
      },
    ],
  },

  // --- Marketplace Platform Admin Boundaries (Strict Admin Only) ---
  {
    path: "admin",
    element: <RoleGuard allowedRoles={["admin"]} />,
    children: [
      {
        path: "",
        element: <AdminOverviewPage />,
      },
      {
        path: "disputes",
        element: <AdminDisputesPage />,
      },
      {
        path: "categories",
        element: <AdminCategoriesPage />,
      },
    ],
  },
];

/**
 * Core Router provider context wrapper initialized exclusively for standalone developer execution.
 * Invoked straight inside apps/admin/src/app/main.tsx and bypassed natively by the Host orchestrator.
 */
export const AppRouterProvider = () => {
  const localRouter = createBrowserRouter([
    ...adminRoutes,
    {
      path: "*",
      element: <Navigate to="/vendor" replace />,
    },
  ]);

  return <RouterProvider router={localRouter} />;
};

export default AppRouterProvider;
