import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  token: string | null;
  role: "customer" | "vendor" | "admin" | null;
  status: "idle" | "authenticated" | "unauthenticated";
}

const extractRoleFromToken = (token: string | null): AuthState["role"] => {
  if (!token) return null;
  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) return null;
    const normalized = payloadBase64.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(normalized));
    return decoded?.role || null;
  } catch {
    return null;
  }
};

const savedToken =
  typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
const savedRole = extractRoleFromToken(savedToken);

const initialState: AuthState = {
  token: savedToken,
  role: savedRole,
  status: savedToken ? "authenticated" : "unauthenticated",
};

/**
 * High-performance slice handling user authentication state and storage sync.
 * Placed flat inside the core store directory to minimize project overhead.
 */
export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ token: string; role: AuthState["role"] }>,
    ) => {
      state.token = action.payload.token;
      state.role = action.payload.role;
      state.status = "authenticated";
      if (typeof window !== "undefined") {
        localStorage.setItem("auth_token", action.payload.token);
      }
    },
    clearSession: (state) => {
      state.token = null;
      state.role = null;
      state.status = "unauthenticated";
      if (typeof window !== "undefined") {
        localStorage.removeItem("auth_token");
      }
    },
    setStatus: (state, action: PayloadAction<AuthState["status"]>) => {
      state.status = action.payload;
    },
  },
});

export const { setSession, clearSession, setStatus } = authSlice.actions;
export const authReducer = authSlice.reducer;
