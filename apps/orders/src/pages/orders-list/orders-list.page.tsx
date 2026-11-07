import { UserOrdersList } from "../../widgets/user-orders-list";

export const OrdersListPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-8 font-sans">
      {/* Подключаем изолированный виджет управления заказами */}
      <UserOrdersList />
    </div>
  );
};

export default OrdersListPage;
