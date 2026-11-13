import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { apiClient } from "./client";
import { AdminMonitoringOverview } from "./types";

const fetchAdminMonitoring = async (): Promise<AdminMonitoringOverview> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: AdminMonitoringOverview;
  }>("/monitoring");
  return data.data;
};

export const useAdminMonitoring = (): UseQueryResult<
  AdminMonitoringOverview,
  Error
> => {
  return useQuery<AdminMonitoringOverview, Error>({
    queryKey: ["admin", "monitoring"],
    queryFn: fetchAdminMonitoring,
    refetchInterval: 30 * 1000,
    staleTime: 15 * 1000,
  });
};
