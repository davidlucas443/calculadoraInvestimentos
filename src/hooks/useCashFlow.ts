import { useQuery } from '@tanstack/react-query';

import { listCashFlowEntries } from '@/repositories/cashFlowRepository';

export function useCashFlow() {
  return useQuery({
    queryKey: ['cash-flow'],
    queryFn: listCashFlowEntries,
  });
}
