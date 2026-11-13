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

/**
 * Exact Category signature model from database schema layer
 */
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  parentId: string | null;
  createdAt: string;
}

/**
 * Payload signature required to create a new Category (Admin boundary)
 */
export interface CreateCategoryPayload {
  name: string;
  parentId?: string | null;
  description?: string | null;
}

/**
 * Exact Product signature model mapping the database catalog definitions
 */
export interface Product {
  id: string;
  vendorId: string;
  categoryId: string | null;
  title: string;
  slug: string;
  description: string | null;
  price: number;
  mainImage: string | null;
  weight: number;
  length: number;
  width: number;
  height: number;
  availableStock: number;
  createdAt: string;
  updatedAt: string;
}

/**
 * Payload signature required to emit a new Product (Vendor boundary)
 */
export interface CreateProductPayload {
  title: string;
  price: number;
  categoryId?: string | null;
  description?: string | null;
  mainImage?: string | null;
  weight?: number;
  length?: number;
  width?: number;
  height?: number;
}

/**
 * Payload signature required to update an existing Product (Vendor / Admin boundary)
 */
export interface UpdateProductPayload extends Partial<CreateProductPayload> {}

/**
 * Query filters signature structure enforced by the dynamic catalog controllers
 */
export interface GetProductsFilters {
  categoryId?: string;
  vendorId?: string;
  page?: number;
  limit?: number;
  onlyAvailable?: boolean | string;
}

/**
 * Unified API response envelope metadata structure for database slices paging
 */
export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/**
 * Unified network envelope mapping exact signatures from catalog dynamic controllers
 */
export interface ProductListResponse {
  success: boolean;
  data: Product[];
  meta: PaginationMeta;
}

export interface CheckoutOrderItem {
  productId: string;
  quantity: number;
}

export interface CheckoutOrderPayload {
  items: CheckoutOrderItem[];
  shippingAddress: Record<string, any>;
  pickupAddress: Record<string, any>;
}

export interface OrderItemResponse {
  id: string;
  orderId: string;
  productId: string;
  vendorId: string;
  productTitle: string;
  productImage?: string | null;
  price: number;
  quantity: number;
  createdAt: string;
}

export interface OrderResponse {
  id: string;
  userId: string;
  status:
    | "pending"
    | "payment_pending"
    | "paid"
    | "confirmed"
    | "shipped"
    | "delivered"
    | "cancelled";
  totalPrice: number;
  vendorTotal?: number;
  trackingNumber?: string | null;
  shippingAddress: Record<string, any>;
  pickupAddress: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  shippingCost?: number | null;
  finalAmount?: number | null;
  invoiceId?: string | null;
  items?: OrderItemResponse[];
}

export interface VendorBalance {
  vendorId: string;
  balance: number; // Доступно к выводу (в копейках)
  heldBalance: number; // Заморожено в холде до доставки (в копейках)
}

export interface VendorPayoutPayload {
  amount: number; // Сумма вывода в копейках
}

export interface VendorPayoutResult {
  vendorId: string;
  remainingBalance: number;
  heldBalance: number;
}

export interface AdminMonitoringOverview {
  timestamp: string;
  infrastructure: {
    status: string;
    uptimeSeconds: number;
    nodeVersion: string;
    environment: string;
    database: {
      status: string;
      latencyMs: number;
    };
    memory: {
      rssMb: number;
      heapUsedMb: number;
      heapTotalMb: number;
    };
  };
  users: {
    total: number;
    customers: number;
    vendors: number;
    admins: number;
  };
  catalog: {
    totalProducts: number;
    outOfStockProducts: number;
    totalCategories: number;
    totalPhysicalStock: number;
    totalReservedStock: number;
  };
  orders: {
    total: number;
    byStatus: Record<string, number>;
    paidGmvCents: number;
    recent: Array<{
      id: string;
      userId: string;
      status: string;
      totalPrice: number;
      shippingCost: number | null;
      finalAmount: number | null;
      trackingNumber: string | null;
      createdAt: string;
    }>;
  };
  finance: {
    platformCommissionCents: number;
    platformShippingCents: number;
    vendorsAvailableCents: number;
    vendorsHeldCents: number;
    transactionsByStatus: Record<string, number>;
  };
  operations: {
    openDisputesCount: number;
    disputesByStatus: Record<string, number>;
    notificationsByStatus: Record<string, number>;
    alerts: {
      stuckPendingOrders: Array<{
        id: string;
        status: string;
        totalPrice: number;
        createdAt: string;
      }>;
      overdueShipmentOrders: Array<{
        id: string;
        status: string;
        totalPrice: number;
        updatedAt: string;
      }>;
      recentFailedNotifications: Array<{
        id: string;
        channel: string;
        recipient: string;
        title: string;
        errorMessage: string | null;
        createdAt: string;
      }>;
    };
  };
}
