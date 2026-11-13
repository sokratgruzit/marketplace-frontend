import { useMemo } from "react";
import { useAdminMonitoring } from "@marketplace-frontend/api";

const DICTIONARY = {
  locale: "ru-RU",
  currency: "RUB",
  uptimeUnits: {
    days: "д",
    hours: "ч",
    minutes: "м",
    seconds: "с",
  },
};

export const useAdminMonitoringView = () => {
  const { data, isLoading, isFetching, error, refetch } = useAdminMonitoring();

  const formatMoney = (cents?: number | null) => {
    const value = Number(cents ?? 0) / 100;
    return new Intl.NumberFormat(DICTIONARY.locale, {
      style: "currency",
      currency: DICTIONARY.currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatUptime = (totalSeconds?: number) => {
    const sec = Math.max(0, Math.floor(totalSeconds ?? 0));
    const days = Math.floor(sec / 86400);
    const hours = Math.floor((sec % 86400) / 3600);
    const minutes = Math.floor((sec % 3600) / 60);
    const seconds = sec % 60;

    const parts: string[] = [];
    if (days > 0) parts.push(`${days}${DICTIONARY.uptimeUnits.days}`);
    if (hours > 0 || days > 0)
      parts.push(`${hours}${DICTIONARY.uptimeUnits.hours}`);
    parts.push(`${minutes}${DICTIONARY.uptimeUnits.minutes}`);
    if (days === 0) parts.push(`${seconds}${DICTIONARY.uptimeUnits.seconds}`);
    return parts.join(" ");
  };

  const formatDateTime = (iso?: string) => {
    if (!iso) return "—";
    return new Date(iso).toLocaleString(DICTIONARY.locale, {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const alertsSummary = useMemo(() => {
    if (!data) {
      return {
        stuckCount: 0,
        overdueCount: 0,
        failedNotifCount: 0,
        openDisputesCount: 0,
        hasCriticalIssues: false,
      };
    }

    const stuckCount = data.operations.alerts.stuckPendingOrders.length;
    const overdueCount = data.operations.alerts.overdueShipmentOrders.length;
    const failedNotifCount = data.operations.notificationsByStatus.failed ?? 0;
    const openDisputesCount = data.operations.openDisputesCount;

    return {
      stuckCount,
      overdueCount,
      failedNotifCount,
      openDisputesCount,
      hasCriticalIssues:
        stuckCount > 0 || overdueCount > 0 || openDisputesCount > 0,
    };
  }, [data]);

  return {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
    alertsSummary,
    formatMoney,
    formatUptime,
    formatDateTime,
  };
};
