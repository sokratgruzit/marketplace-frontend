import { useMutation } from "@tanstack/react-query";
import { apiClient } from "./client";

export interface UploadFileResponse {
  success: boolean;
  url: string;
  key?: string;
}

export interface UploadFilePayload {
  file: File;
  folder?: string;
}

/**
 * Загружает изображение в объектное хранилище (лимит 5 МБ, только изображения)
 */
export const uploadStorageFile = async ({
  file,
  folder = "products",
}: UploadFilePayload): Promise<UploadFileResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await apiClient.post<UploadFileResponse>(
    "/storage/upload",
    formData,
    {
      params: { folder },
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return data;
};

/**
 * Удаляет файл из объектного хранилища по его URL или ключу
 */
export const deleteStorageFile = async (
  fileUrl: string,
): Promise<{ success: boolean }> => {
  const { data } = await apiClient.delete<{ success: boolean }>(
    "/storage/delete",
    {
      data: { url: fileUrl },
    },
  );

  return data;
};

/**
 * Хук мутации TanStack Query для загрузки медиа-файлов
 */
export const useUploadFile = () => {
  return useMutation<UploadFileResponse, Error, UploadFilePayload>({
    mutationFn: uploadStorageFile,
  });
};

/**
 * Хук мутации TanStack Query для удаления медиа-файлов
 */
export const useDeleteFile = () => {
  return useMutation<{ success: boolean }, Error, string>({
    mutationFn: deleteStorageFile,
  });
};
