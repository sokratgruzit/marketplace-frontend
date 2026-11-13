import { z } from "zod";

/**
 * Strict validation blueprint for creating a new marketplace category.
 */
export const createCategorySchema = z.object({
  name: z
    .string("Укажите название категории")
    .trim()
    .min(2, "Название категории должно содержать минимум 2 символа")
    .max(100, "Название категории не должно превышать 100 символов"),
  parentId: z.string().trim().optional().nullable(),
  description: z
    .string()
    .trim()
    .max(500, "Описание не должно превышать 500 символов")
    .optional()
    .nullable(),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
