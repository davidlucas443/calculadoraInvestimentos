import { useQuery } from '@tanstack/react-query';

import { listTransactions } from '@/repositories/transactionsRepository';

export function useTransactions() {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: listTransactions,
  });
}
