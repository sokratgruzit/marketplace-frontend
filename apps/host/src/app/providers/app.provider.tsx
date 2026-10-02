import { ReactNode, useEffect } from "react";
import { Provider, useDispatch } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "../store";
import { clearSession } from "../store/auth.slice";

// Centralized high-performance query client instance for the host application scope
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

interface AppProviderProps {
  children: ReactNode;
}

/**
 * Inner bridge component to safely access Redux dispatch within the providers tree context.
 */
const AppEventBridge = ({ children }: AppProviderProps) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const handleUnauthorized = () => {
      // Synchronously purges Redux state and localStorage when the 24-hour token expires
      dispatch(clearSession());
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [dispatch]);

  return <>{children}</>;
};

/**
 * High-order core application provider shell wrapping state and query context layers.
 * Old BrowserRouter has been completely removed to prevent runtime collisions with data-routers.
 */
export const AppProvider = ({ children }: AppProviderProps) => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <AppEventBridge>{children}</AppEventBridge>
      </QueryClientProvider>
    </Provider>
  );
};
