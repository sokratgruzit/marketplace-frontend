import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthState {
  token: string | null;
  role: "customer" | "vendor" | "admin" | null;
  status: "idle" | "authenticated" | "unauthenticated";
}

const hasToken =
  typeof window !== "undefined" ? !!localStorage.getItem("auth_token") : false;

const initialState: AuthState = {
  token:
    typeof window !== "undefined" ? localStorage.getItem("auth_token") : null,
  role: null,
  // If no token exists on startup, instantly drop to unauthenticated to avoid splash hangs
  status: hasToken ? "idle" : "unauthenticated",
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
