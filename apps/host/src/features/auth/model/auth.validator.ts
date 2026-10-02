import { z } from "zod";

/**
 * Strict validation blueprint for the existing user login sequence.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must contain at least 6 characters"),
});

export type LoginSchemaInput = z.infer<typeof loginSchema>;

/**
 * Strict validation blueprint for creating a new marketplace account.
 */
export const registerSchema = z.object({
  name: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Name must contain at least 2 characters"),
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must contain at least 6 characters"),
  role: z.enum(["customer", "vendor"]),
});

export type RegisterSchemaInput = z.infer<typeof registerSchema>;

/**
 * Strict validation blueprint for requesting a password reset vector.
 */
export const forgotSchema = z.object({
  email: z
    .string()
    .min(1, "Email address is required")
    .email("Please enter a valid email address"),
});

export type ForgotSchemaInput = z.infer<typeof forgotSchema>;
