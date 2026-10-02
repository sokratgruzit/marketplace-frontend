/**
 * Credentials required for authenticating an existing user
 */
export interface LoginCredentials {
  email: string;
  password?: string;
}

/**
 * Payload required for registering a new customer or vendor account
 */
export interface RegisterPayload {
  email: string;
  password?: string;
  name: string;
  role: "customer" | "vendor";
}

/**
 * User record nested within successful authentication responses
 */
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: "customer" | "vendor" | "admin";
}

/**
 * Exact signature returned directly from usersService.login
 */
export interface AuthResponse {
  token: string;
  user: AuthUser;
}

/**
 * Exact signature returned directly from usersService.register
 */
export interface RegisterResponse {
  id: string;
  email: string;
  name: string;
  role: "customer" | "vendor" | "admin";
  slug: string;
}
