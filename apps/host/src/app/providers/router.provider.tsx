import { useSelector } from "react-redux";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
  RouteObject,
} from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { AuthPage } from "../../pages/auth/auth.page";
import { useAuthInit } from "../../features/auth/model/auth.hook";
import { AuthState } from "../store/auth.slice";
import { MainLayout } from "../../widgets/main-layout/ui/main-layout";

/**
 * Route guard component protecting specialized internal view boundaries.
 * Redirects unauthenticated guests natively straight back to the login gateway.
 */
const ProtectedRoute = ({ status }: { status: string }) => {
  if (status !== "authenticated") {
    return <Navigate to="/auth" replace />;
  }
  return <Outlet />;
};

/**
 * High-fidelity Router provider component injected directly into the application bootstrap chain.
 * Centered around an open-marketplace architecture where catalog views remain globally public.
 */
export const AppRouterProvider = () => {
  // Executes our startup session verification engine before evaluating paths
  useAuthInit();

  // Reads our high-performance session state machine variables directly from the core store
  const { status } = useSelector((state: { auth: AuthState }) => state.auth);

  // Локальные состояния для хранения динамически импортируемых роутов из обоих микрофронтендов
  const [shopFederatedRoutes, setShopFederatedRoutes] = useState<RouteObject[]>([]);
  const [ordersFederatedRoutes, setOrdersFederatedRoutes] = useState<RouteObject[]>([]);
  const [isRoutesLoading, setIsRoutesLoading] = useState(true);

  useEffect(() => {
    const loadAllRemoteRoutes = async () => {
      try {
        setIsRoutesLoading(true);
        
        // Параллельно и асинхронно загружаем ассеты Module Federation из обоих портов
        const [shopModule, ordersModule] = await Promise.all([
          import("shop/shopRouter"),
          import("orders/ordersRouter"),
        ]);

        setShopFederatedRoutes(shopModule.shopRoutes);
        setOrdersFederatedRoutes(ordersModule.ordersRoutes);
      } catch (error) {
        console.error(
          "Failed to fetch remote micro-frontends routes ledger:",
          error,
        );
      } finally {
        setIsRoutesLoading(false);
      }
    };

    loadAllRemoteRoutes();
  }, []);

  /**
   * Split-perimeter route distribution engine mapping rules.
   * Dynamically segregates incoming flat remote route array blocks into public or private view targets.
   */
  const processedRoutes = useMemo(() => {
    const publicRoutesList: RouteObject[] = [];
    const protectedRoutesList: RouteObject[] = [];

    // Распределяем очищенные роуты магазина (каталог, карточка, корзина)
    shopFederatedRoutes.forEach((route) => {
      const isPublicPath =
        route.path === "" ||
        route.path === "catalog" ||
        route.path?.startsWith("product") ||
        route.path === "cart";

      if (isPublicPath) {
        publicRoutesList.push(route);
      } else {
        protectedRoutesList.push(route);
      }
    });

    // Так как все роуты из модуля orders (заказы, споры, балансы вендора) приватные,
    // мы их без дополнительных проверок складываем строго в защищенный периметр
    ordersFederatedRoutes.forEach((route) => {
      protectedRoutesList.push(route);
    });

    return { publicRoutesList, protectedRoutesList };
  }, [shopFederatedRoutes, ordersFederatedRoutes]);

  /**
   * Declarative production-grade routing schema architecture.
   * Centralizes all core application view boundaries and micro-frontend paths based on session machine state.
   */
  const router = useMemo(() => {
    return createBrowserRouter([
      {
        path: "/",
        // FIXED: The router no longer defines markup. It delegates rendering to the layout widget.
        element: <MainLayout />,
        children: [
          // 1. Core Public Space Layout Slots (Catalog, Details, Cart)
          ...processedRoutes.publicRoutesList,

          // 2. Sealed Perimeter Gateway (Orders, Disputes, Vendor Dashboard)
          {
            element: <ProtectedRoute status={status} />,
            children: processedRoutes.protectedRoutesList,
          },
        ],
      },
      {
        path: "/auth",
        element:
          status === "authenticated" ? (
            <Navigate to="/" replace />
          ) : (
            <AuthPage />
          ),
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ]);
  }, [status, processedRoutes]);

  // Splash Screen Loader Guard: blocks flash-rendering during network route assembly
  if (status === "idle" || isRoutesLoading) {
    return (
      <div className="min-h-dvh w-full bg-brand-50 flex flex-col justify-center items-center mobile-safe-area">
        <div className="w-12 h-12 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
      </div>
    );
  }

  return <RouterProvider router={router} />;
};
