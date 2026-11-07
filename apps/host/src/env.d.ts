/// <reference types="vite/client" />

declare module "shop/shopRouter" {
  import { RouteObject } from "react-router-dom";
  export const shopRoutes: RouteObject[];
}

declare module "orders/ordersRouter" {
  import { RouteObject } from "react-router-dom";
  export const ordersRoutes: RouteObject[];
}
