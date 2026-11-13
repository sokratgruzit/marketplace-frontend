import { Link } from "react-router-dom";
import { useVendorOverview } from "../../features/vendor-overview/model/use-vendor-overview";

const DICTIONARY = {
  welcome: {
    greetingPrefix: "Добро пожаловать, ",
    subtitle: "Сводка по вашим изделиям на витрине, заказам и отгрузкам.",
    productsLink: "Мои товары",
    ordersLink: "Перейти к заказам",
  },
  loading: "Загрузка сводки мастерской...",
  metrics: {
    productsTitle: "Товаров в каталоге",
    inStockPrefix: "В наличии: ",
    activeOrdersTitle: "Требуют сборки / отправки",
    totalOrdersPrefix: "Всего заказов: ",
    shippedOrdersTitle: "В пути (Почта России)",
    shippedOrdersSubtitle: "Переданы в доставку",
    revenueTitle: "Оборот по оплаченным заказам",
    revenueSubtitle: "Без учёта отмен",
  },
  recentOrders: {
    title: "Последние заказы",
    allOrdersLink: "Все заказы →",
    empty: "У вас пока нет поступивших заказов.",
    orderPrefix: "#",
  },
  currency: "₽",
};

export const VendorOverviewPage = () => {
  const { vendorName, stats, recentOrders, isLoading } = useVendorOverview();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-stone-200 rounded-2xl p-6 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-stone-900">
            {DICTIONARY.welcome.greetingPrefix}
            {vendorName}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {DICTIONARY.welcome.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <Link
            to="/vendor/products"
            className="px-4 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-sm font-medium text-stone-800 transition-colors"
          >
            {DICTIONARY.welcome.productsLink}
          </Link>
          <Link
            to="/vendor/orders"
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium transition-colors"
          >
            {DICTIONARY.welcome.ordersLink}
          </Link>
        </div>
      </div>

      {isLoading ? (
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.loading}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-medium text-stone-500">
                {DICTIONARY.metrics.productsTitle}
              </p>
              <p className="text-2xl font-bold text-stone-900 mt-1.5">
                {stats.totalProducts}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {DICTIONARY.metrics.inStockPrefix}
                {stats.inStockProducts}
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-medium text-stone-500">
                {DICTIONARY.metrics.activeOrdersTitle}
              </p>
              <p className="text-2xl font-bold text-stone-900 mt-1.5">
                {stats.activeOrdersCount}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {DICTIONARY.metrics.totalOrdersPrefix}
                {stats.totalOrders}
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-medium text-stone-500">
                {DICTIONARY.metrics.shippedOrdersTitle}
              </p>
              <p className="text-2xl font-bold text-stone-900 mt-1.5">
                {stats.shippedOrdersCount}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {DICTIONARY.metrics.shippedOrdersSubtitle}
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs">
              <p className="text-xs font-medium text-stone-500">
                {DICTIONARY.metrics.revenueTitle}
              </p>
              <p className="text-2xl font-bold text-stone-900 mt-1.5">
                {stats.completedRevenueRub.toLocaleString("ru-RU", {
                  minimumFractionDigits: 0,
                  maximumFractionDigits: 2,
                })}{" "}
                {DICTIONARY.currency}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {DICTIONARY.metrics.revenueSubtitle}
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">
                {DICTIONARY.recentOrders.title}
              </h2>
              <Link
                to="/vendor/orders"
                className="text-xs font-medium text-stone-600 hover:text-stone-900"
              >
                {DICTIONARY.recentOrders.allOrdersLink}
              </Link>
            </div>

            {recentOrders.length === 0 ? (
              <p className="text-sm text-stone-500 py-4">
                {DICTIONARY.recentOrders.empty}
              </p>
            ) : (
              <div className="divide-y divide-stone-100">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <span className="font-semibold text-stone-900">
                        {DICTIONARY.recentOrders.orderPrefix}
                        {order.id.slice(0, 8).toUpperCase()}
                      </span>
                      <span className="text-xs text-stone-400 ml-2.5">
                        {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 font-medium">
                        {order.status}
                      </span>
                      <span className="font-semibold text-stone-900">
                        {(
                          (order.vendorTotal ?? order.totalPrice) / 100
                        ).toLocaleString("ru-RU")}{" "}
                        {DICTIONARY.currency}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};
