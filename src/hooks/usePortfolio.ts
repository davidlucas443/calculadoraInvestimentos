import { useQuery } from '@tanstack/react-query';

import { listAssets } from '@/repositories/assetsRepository';
import { listGoals } from '@/repositories/goalsRepository';
import { listCashFlowEntries } from '@/repositories/cashFlowRepository';
import { listTransactions } from '@/repositories/transactionsRepository';

export function usePortfolio() {
  return useQuery({
    queryKey: ['portfolio'],
    queryFn: async () => {
      const [assets, goals, cashFlows, transactions] = await Promise.all([
        listAssets(),
        listGoals(),
        listCashFlowEntries(),
        listTransactions(),
      ]);

      return { assets, goals, cashFlows, transactions };
    },
    staleTime: 30_000,
  });
}
