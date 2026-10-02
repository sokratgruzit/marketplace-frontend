import { useSelector } from "react-redux";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { AuthPage } from "../../pages/auth/auth.page";
import { useAuthInit } from "../../features/auth/model/auth.hook";
import { AuthState } from "../store/auth.slice";

/**
 * High-fidelity Router provider component injected directly into the application bootstrap chain.
 * Dynamically recalculates active route guards and paths based on Redux session state flags.
 */
export const AppRouterProvider = () => {
  // Executes our startup session verification engine before evaluating paths
  useAuthInit();

  // Reads our high-performance session state machine variables directly from the core store
  const { status } = useSelector((state: { auth: AuthState }) => state.auth);

  // 1. Splash Screen Loader Guard: blocks flash-rendering during initial 24-hour token hydration loops
  if (status === "idle") {
    return (
      <div className="min-h-dvh w-full bg-brand-50 flex flex-col justify-center items-center mobile-safe-area">
        <div className="w-12 h-12 rounded-full border-4 border-brand-200 border-t-brand-500 animate-spin" />
      </div>
    );
  }

  /**
   * Declarative production-grade routing schema architecture.
   * Centralizes all core application view boundaries and micro-frontend paths based on session machine state.
   */
  const router = createBrowserRouter(
    status === "authenticated"
      ? [
          {
            path: "/",
            element: (
              <div className="p-8 text-stone-900 font-medium">
                Main Workspace Protected Layout (Module Federation Ready Slot)
              </div>
            ),
          },
          {
            path: "*",
            element: <Navigate to="/" replace />,
          },
        ]
      : [
          {
            path: "/auth",
            element: <AuthPage />,
          },
          {
            path: "*",
            element: <Navigate to="/auth" replace />,
          },
        ],
  );

  return <RouterProvider router={router} />;
};
