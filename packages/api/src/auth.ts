import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { apiClient } from "./client";
import {
  LoginCredentials,
  RegisterPayload,
  AuthResponse,
  RegisterResponse,
} from "./types";

/**
 * Sends a POST request to authenticate the user and obtain a JWT token
 */
const loginUser = async (
  credentials: LoginCredentials,
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>(
    "/users/login",
    credentials,
  );
  return data;
};

/**
 * Sends a POST request to register a new customer or vendor account
 */
const registerUser = async (
  payload: RegisterPayload,
): Promise<RegisterResponse> => {
  const { data } = await apiClient.post<RegisterResponse>(
    "/users/register",
    payload,
  );
  return data;
};

/**
 * Sends a POST request to request a password reset link
 */
const forgotPassword = async (payload: {
  email: string;
}): Promise<{ success: boolean; message: string }> => {
  const { data } = await apiClient.post<{ success: boolean; message: string }>(
    "/users/forgot-password",
    payload,
  );
  return data;
};

/**
 * Sends a GET request to extract user address pool vectors and implicitly verify JWT validity
 */
export const fetchAddresses = async (): Promise<any> => {
  const { data } = await apiClient.get<any>("/users/addresses");
  return data;
};

/**
 * Custom React Query hook for handling user authentication lifecycle
 */
export const useLogin = (): UseMutationResult<
  AuthResponse,
  Error,
  LoginCredentials
> => {
  return useMutation<AuthResponse, Error, LoginCredentials>({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (data?.token && typeof window !== "undefined") {
        localStorage.setItem("auth_token", data.token);
      }
    },
  });
};

/**
 * Custom React Query hook for handling user account registration
 */
export const useRegister = (): UseMutationResult<
  RegisterResponse,
  Error,
  RegisterPayload
> => {
  return useMutation<RegisterResponse, Error, RegisterPayload>({
    mutationFn: registerUser,
    onSuccess: (data) => {
      if ((data as any)?.token && typeof window !== "undefined") {
        localStorage.setItem("auth_token", (data as any).token);
      }
    },
  });
};

/**
 * Custom React Query hook for requesting a password reset token
 */
export const useForgotPassword = (): UseMutationResult<
  { success: boolean; message: string },
  Error,
  { email: string }
> => {
  return useMutation<
    { success: boolean; message: string },
    Error,
    { email: string }
  >({
    mutationFn: forgotPassword,
  });
};
