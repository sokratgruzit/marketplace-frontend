import { Link } from "react-router-dom";
import { useAdminMonitoringView } from "../../features/admin-monitoring/model/use-admin-monitoring-view";

const DICTIONARY = {
  header: {
    title: "Мониторинг и здоровье платформы",
    subtitlePrefix: "Последний срез телеметрии: ",
    refreshBtn: "Обновить сейчас",
    refreshingBtn: "Обновление...",
    categoriesLink: "Категории →",
  },
  states: {
    loading: "Сбор телеметрии базы данных, очередей и финансовых счетов...",
    errorPrefix: "Ошибка загрузки мониторинга: ",
    unknownError: "Неизвестная ошибка",
  },
  infra: {
    sectionTitle: "Инфраструктура и Runtime (Live Health)",
    statusHealthy: "Система в норме",
    dbTitle: "PostgreSQL (Supabase)",
    dbLatencySuffix: " мс",
    uptimeTitle: "Uptime процесса Node.js",
    memoryTitle: "Память (RSS / Heap)",
    memoryUnit: " МБ",
    heapPrefix: "Heap: ",
    envTitle: "Среда и Node",
    eventBusActive: "Event Bus: Active",
  },
  finance: {
    sectionTitle: "Финансовый контур и эскроу",
    gmvLabel: "Оплаченный оборот (GMV)",
    commissionLabel: "Комиссия площадки",
    shippingLabel: "Логистический резерв (Почта)",
    vendorsHeldLabel: "В холде у мастеров (Эскроу)",
    vendorsAvailableLabel: "Доступно мастерам к выводу",
  },
  watchdog: {
    sectionTitle: "Операционный Watchdog (SLA и Саги)",
    stuckTitle: "Зависшие заказы в pending (> 15 мин)",
    overdueTitle: "Просроченная отгрузка мастером (> 48 ч)",
    disputesTitle: "Открытые диспуты (Арбитраж)",
    failedNotifTitle: "Сбои шлюза уведомлений (failed)",
  },
  entities: {
    sectionTitle: "Пользователи, каталог и склад",
    usersTotal: "Всего пользователей",
    customers: "Покупатели",
    vendors: "Мастера",
    admins: "Админы",
    productsTotal: "Товаров в каталоге",
    outOfStock: "Нет в наличии (0 шт.)",
    stockPhysical: "Физический остаток на складе",
    stockReserved: "Забронировано под заказы",
  },
  recentOrders: {
    sectionTitle: "Последние заказы на платформе",
    empty: "Заказов пока нет",
    colId: "ID заказа",
    colStatus: "Статус",
    colTotal: "Товары",
    colShipping: "Доставка",
    colTracking: "Трек-номер",
    colCreated: "Создан",
    emptyValue: "—",
    statuses: {
      pending: "Ожидает расчёта",
      paid: "Оплачен",
      confirmed: "В сборке",
      shipped: "В пути",
      delivered: "Доставлен",
      cancelled: "Отменён",
    } as Record<string, string>,
  },
};

export const AdminOverviewPage = () => {
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
    alertsSummary,
    formatMoney,
    formatUptime,
    formatDateTime,
  } = useAdminMonitoringView();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans">
        <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center text-sm text-stone-500">
          {DICTIONARY.states.loading}
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans">
        <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-sm text-red-700">
          {DICTIONARY.states.errorPrefix}
          {error?.message || DICTIONARY.states.unknownError}
        </div>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 pb-12 font-sans space-y-6">
      <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-stone-900">
              {DICTIONARY.header.title}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {DICTIONARY.infra.statusHealthy}
            </span>
          </div>
          <p className="text-xs text-stone-500 mt-1">
            {DICTIONARY.header.subtitlePrefix}
            <span className="font-mono text-stone-700">
              {formatDateTime(data.timestamp)}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/categories"
            className="px-4 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
          >
            {DICTIONARY.header.categoriesLink}
          </Link>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold disabled:opacity-50 transition-colors"
          >
            {isFetching
              ? DICTIONARY.header.refreshingBtn
              : DICTIONARY.header.refreshBtn}
          </button>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {DICTIONARY.infra.sectionTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">{DICTIONARY.infra.dbTitle}</p>
            <p className="text-xl font-black text-emerald-700 mt-1">
              {data.infrastructure.database.latencyMs}
              {DICTIONARY.infra.dbLatencySuffix}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">
              {data.infrastructure.database.status}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.infra.uptimeTitle}
            </p>
            <p className="text-xl font-black text-stone-900 mt-1">
              {formatUptime(data.infrastructure.uptimeSeconds)}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">
              {data.infrastructure.nodeVersion}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.infra.memoryTitle}
            </p>
            <p className="text-xl font-black text-stone-900 mt-1">
              {data.infrastructure.memory.rssMb}
              {DICTIONARY.infra.memoryUnit}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">
              {DICTIONARY.infra.heapPrefix}
              {data.infrastructure.memory.heapUsedMb} /{" "}
              {data.infrastructure.memory.heapTotalMb}
              {DICTIONARY.infra.memoryUnit}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.infra.envTitle}
            </p>
            <p className="text-xl font-black text-stone-900 mt-1 uppercase">
              {data.infrastructure.environment}
            </p>
            <p className="text-[11px] text-stone-400 mt-1">
              {DICTIONARY.infra.eventBusActive}
            </p>
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {DICTIONARY.watchdog.sectionTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            className={`border rounded-2xl p-4 shadow-xs ${
              alertsSummary.stuckCount > 0
                ? "bg-red-50 border-red-200"
                : "bg-white border-stone-200"
            }`}
          >
            <p className="text-xs text-stone-600">
              {DICTIONARY.watchdog.stuckTitle}
            </p>
            <p
              className={`text-2xl font-black mt-1 ${
                alertsSummary.stuckCount > 0 ? "text-red-700" : "text-stone-900"
              }`}
            >
              {alertsSummary.stuckCount}
            </p>
          </div>

          <div
            className={`border rounded-2xl p-4 shadow-xs ${
              alertsSummary.overdueCount > 0
                ? "bg-amber-50 border-amber-200"
                : "bg-white border-stone-200"
            }`}
          >
            <p className="text-xs text-stone-600">
              {DICTIONARY.watchdog.overdueTitle}
            </p>
            <p
              className={`text-2xl font-black mt-1 ${
                alertsSummary.overdueCount > 0
                  ? "text-amber-700"
                  : "text-stone-900"
              }`}
            >
              {alertsSummary.overdueCount}
            </p>
          </div>

          <div
            className={`border rounded-2xl p-4 shadow-xs ${
              alertsSummary.openDisputesCount > 0
                ? "bg-amber-50 border-amber-200"
                : "bg-white border-stone-200"
            }`}
          >
            <p className="text-xs text-stone-600">
              {DICTIONARY.watchdog.disputesTitle}
            </p>
            <p
              className={`text-2xl font-black mt-1 ${
                alertsSummary.openDisputesCount > 0
                  ? "text-amber-700"
                  : "text-stone-900"
              }`}
            >
              {alertsSummary.openDisputesCount}
            </p>
          </div>

          <div
            className={`border rounded-2xl p-4 shadow-xs ${
              alertsSummary.failedNotifCount > 0
                ? "bg-red-50 border-red-200"
                : "bg-white border-stone-200"
            }`}
          >
            <p className="text-xs text-stone-600">
              {DICTIONARY.watchdog.failedNotifTitle}
            </p>
            <p
              className={`text-2xl font-black mt-1 ${
                alertsSummary.failedNotifCount > 0
                  ? "text-red-700"
                  : "text-stone-900"
              }`}
            >
              {alertsSummary.failedNotifCount}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {DICTIONARY.finance.sectionTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.finance.gmvLabel}
            </p>
            <p className="text-lg font-black text-stone-900 mt-1">
              {formatMoney(data.orders.paidGmvCents)}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.finance.commissionLabel}
            </p>
            <p className="text-lg font-black text-emerald-700 mt-1">
              {formatMoney(data.finance.platformCommissionCents)}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.finance.shippingLabel}
            </p>
            <p className="text-lg font-black text-stone-900 mt-1">
              {formatMoney(data.finance.platformShippingCents)}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.finance.vendorsHeldLabel}
            </p>
            <p className="text-lg font-black text-amber-700 mt-1">
              {formatMoney(data.finance.vendorsHeldCents)}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-4 shadow-xs">
            <p className="text-xs text-stone-500">
              {DICTIONARY.finance.vendorsAvailableLabel}
            </p>
            <p className="text-lg font-black text-stone-900 mt-1">
              {formatMoney(data.finance.vendorsAvailableCents)}
            </p>
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {DICTIONARY.entities.sectionTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-900">
                {DICTIONARY.entities.usersTotal}
              </span>
              <span className="text-xl font-black text-stone-900">
                {data.users.total}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-stone-100 text-xs">
              <div>
                <p className="text-stone-400">
                  {DICTIONARY.entities.customers}
                </p>
                <p className="font-bold text-stone-800 mt-0.5">
                  {data.users.customers}
                </p>
              </div>
              <div>
                <p className="text-stone-400">{DICTIONARY.entities.vendors}</p>
                <p className="font-bold text-stone-800 mt-0.5">
                  {data.users.vendors}
                </p>
              </div>
              <div>
                <p className="text-stone-400">{DICTIONARY.entities.admins}</p>
                <p className="font-bold text-stone-800 mt-0.5">
                  {data.users.admins}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-900">
                {DICTIONARY.entities.productsTotal}
              </span>
              <span className="text-xl font-black text-stone-900">
                {data.catalog.totalProducts}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-stone-100 text-xs">
              <div>
                <p className="text-stone-400">
                  {DICTIONARY.entities.outOfStock}
                </p>
                <p className="font-bold text-red-600 mt-0.5">
                  {data.catalog.outOfStockProducts}
                </p>
              </div>
              <div>
                <p className="text-stone-400">
                  {DICTIONARY.entities.stockPhysical}
                </p>
                <p className="font-bold text-stone-800 mt-0.5">
                  {data.catalog.totalPhysicalStock}
                </p>
              </div>
              <div>
                <p className="text-stone-400">
                  {DICTIONARY.entities.stockReserved}
                </p>
                <p className="font-bold text-amber-700 mt-0.5">
                  {data.catalog.totalReservedStock}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          {DICTIONARY.recentOrders.sectionTitle}
        </h2>
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs">
          {data.orders.recent.length === 0 ? (
            <div className="p-8 text-center text-sm text-stone-500">
              {DICTIONARY.recentOrders.empty}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200 bg-stone-50 text-xs font-semibold text-stone-600">
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colId}
                    </th>
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colStatus}
                    </th>
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colTotal}
                    </th>
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colShipping}
                    </th>
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colTracking}
                    </th>
                    <th className="py-3 px-4">
                      {DICTIONARY.recentOrders.colCreated}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs">
                  {data.orders.recent.map((order) => (
                    <tr key={order.id} className="hover:bg-stone-50">
                      <td className="py-3 px-4 font-mono text-stone-700">
                        {order.id.slice(0, 8)}…
                      </td>
                      <td className="py-3 px-4 font-semibold text-stone-900">
                        {DICTIONARY.recentOrders.statuses[order.status] ||
                          order.status}
                      </td>
                      <td className="py-3 px-4 font-semibold text-stone-900">
                        {formatMoney(order.totalPrice)}
                      </td>
                      <td className="py-3 px-4 text-stone-600">
                        {order.shippingCost !== null
                          ? formatMoney(order.shippingCost)
                          : DICTIONARY.recentOrders.emptyValue}
                      </td>
                      <td className="py-3 px-4 font-mono text-stone-600">
                        {order.trackingNumber ||
                          DICTIONARY.recentOrders.emptyValue}
                      </td>
                      <td className="py-3 px-4 text-stone-500">
                        {formatDateTime(order.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
