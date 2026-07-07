import { useQuery } from '@tanstack/react-query';

import { getDashboardSnapshot } from '@/services/dashboard/dashboardService';

export function useDashboard() {
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: getDashboardSnapshot,
    staleTime: 30_000,
  });
}
