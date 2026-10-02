import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
import { fetchAddresses } from "@marketplace-frontend/api";
import { setStatus, AuthState } from "../../../app/store/auth.slice";

/**
 * Enterprise-grade initialization hook to hydrate session state on startup.
 * Safely evaluates the 24-hour token validity before releasing the screen loader.
 */
export const useAuthInit = () => {
  const dispatch = useDispatch();
  const { token, status } = useSelector(
    (state: { auth: AuthState }) => state.auth,
  );

  // High-performance query to validate the token against the backend perimeter
  const { isError, isSuccess } = useQuery({
    queryKey: ["session-verification"],
    queryFn: fetchAddresses,
    // Only execute if we actually have a token string pre-hydrated from localStorage
    enabled: status === "idle" && !!token,
    retry: false,
    staleTime: Infinity,
    gcTime: 0,
  });

  useEffect(() => {
    // Scenario A: No token detected on startup, immediately unlock guest gates
    if (status === "idle" && !token) {
      dispatch(setStatus("unauthenticated"));
      return;
    }

    // Scenario B: Token is valid and authenticated by backend middleware
    if (isSuccess && status === "idle") {
      dispatch(setStatus("authenticated"));
    }

    // Scenario C: Token is invalid, expired, or rejected by backend middleware
    if (isError && status === "idle") {
      dispatch(setStatus("unauthenticated"));
    }
  }, [status, token, isSuccess, isError, dispatch]);

  return { isInitializing: status === "idle" };
};
