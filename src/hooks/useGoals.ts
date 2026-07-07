import { useQuery } from '@tanstack/react-query';

import { listGoals } from '@/repositories/goalsRepository';

export function useGoals() {
  return useQuery({
    queryKey: ['goals'],
    queryFn: listGoals,
  });
}
