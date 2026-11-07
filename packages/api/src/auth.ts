import {
  useMutation,
  useQuery,
  UseMutationResult,
  UseQueryResult,
} from "@tanstack/react-query";
import { apiClient } from "./client";
import {
  LoginCredentials,
  RegisterPayload,
  AuthResponse,
  RegisterResponse,
} from "./types";

// 1. Фиксируем строгие TypeScript контракты под твою схему user_addresses в БД
export interface UserAddressPayload {
  title: string; // Например: 'Дом', 'Работа'
  postalCode: string; // Почтовый индекс (Критично для Почты России)
  country?: string; // Дефолт: 'Россия'
  region: string; // Область / Регион
  city: string; // Город
  street: string; // Улица
  house: string; // Дом
  flat?: string; // Квартира / Офис
  formattedAddress: string; // Полная собранная строка адреса для интерфейса
  isDefault?: boolean;
}

export interface UserAddressResponse extends UserAddressPayload {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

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
 * ЗАПРОС: Получить пул всех сохраненных адресов текущего пользователя
 */
export const fetchAddresses = async (): Promise<{
  success: boolean;
  data: UserAddressResponse[];
}> => {
  const { data } = await apiClient.get<any>("/users/addresses");
  return data;
};

/**
 * МУТАЦИЯ: Сохранить новый верифицированный адрес доставки в профиль пользователя
 */
export const createAddress = async (
  payload: UserAddressPayload,
): Promise<{ success: boolean; data: UserAddressResponse }> => {
  const { data } = await apiClient.post<any>("/users/addresses", payload);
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

/**
 * ХУК: Реактивный запрос списка адресов пользователя с кэшированием TanStack Query
 */
export const useUserAddresses = (authStatus?: string) => {
  return useQuery({
    // Добавляем статус авторизации в ключ кэша, чтобы изолировать сессии
    queryKey: ["user_addresses", authStatus],
    queryFn: fetchAddresses,
    // Запрос физически заблокирован в сети, пока стор приложения не подтвердит статус
    enabled: authStatus === "authenticated",
  });
};

/**
 * ХУК: Мутация для сохранения нового адреса Почты России прямо из интерфейса Чекаута
 */
export const useCreateAddress = () => {
  return useMutation({
    mutationFn: createAddress,
  });
};
