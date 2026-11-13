import { z } from "zod";

/**
 * Strict validation blueprint for creating or updating a vendor product.
 */
export const productFormSchema = z.object({
  title: z
    .string("Укажите название товара")
    .trim()
    .min(2, "Название товара должно содержать минимум 2 символа")
    .max(150, "Название товара не должно превышать 150 символов"),
  categoryId: z.string().trim().optional(),
  priceRub: z.coerce
    .number("Укажите корректную цену (минимум 1 ₽)")
    .min(1, "Укажите корректную цену (минимум 1 ₽)"),
  stock: z.coerce
    .number("Укажите корректный остаток на складе (0 или больше)")
    .int("Остаток должен быть целым числом")
    .min(0, "Укажите корректный остаток на складе (0 или больше)"),
  description: z
    .string()
    .trim()
    .max(2000, "Описание не должно превышать 2000 символов")
    .optional(),
  mainImage: z.string().trim().optional(),
  weight: z.coerce
    .number("Вес не может быть отрицательным")
    .int("Вес должен быть целым числом (в граммах)")
    .min(0, "Вес не может быть отрицательным"),
  length: z.coerce
    .number("Длина не может быть отрицательной")
    .int("Длина должна быть целым числом (в см)")
    .min(0, "Длина не может быть отрицательной"),
  width: z.coerce
    .number("Ширина не может быть отрицательной")
    .int("Ширина должна быть целым числом (в см)")
    .min(0, "Ширина не может быть отрицательной"),
  height: z.coerce
    .number("Высота не может быть отрицательной")
    .int("Высота должна быть целым числом (в см)")
    .min(0, "Высота не может быть отрицательной"),
});

export type ProductFormValidatedInput = z.infer<typeof productFormSchema>;

/**
 * Strict validation blueprint for uploading a product image file.
 */
export const productImageFileSchema = z.object({
  type: z
    .string()
    .refine(
      (val) => val.startsWith("image/"),
      "Можно загружать только изображения (JPG, PNG, WebP)",
    ),
  size: z
    .number()
    .max(5 * 1024 * 1024, "Размер файла не должен превышать 5 МБ"),
});
