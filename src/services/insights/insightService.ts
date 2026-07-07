import { DashboardSnapshot } from '@/types/domain';
import { formatCurrency, formatPercent } from '@/utils/format';

export function buildInsights(snapshot: DashboardSnapshot): string[] {
  const goalProgress = snapshot.goalProgress ?? 0;
  const insights = [
    `Você investiu ${formatCurrency(snapshot.monthlyContributions)} este mês.`,
    `Sua carteira cresceu ${formatPercent(snapshot.profitPercent)} no acumulado.`,
    `Seu maior bloco patrimonial está em ${snapshot.categories[0]?.label ?? 'carteira diversificada'}.`,
    `Você recebeu ${formatCurrency(snapshot.dividendsReceived)} em dividendos.`,
  ];

  if (goalProgress >= 0) {
    insights.push(`Você já atingiu ${formatPercent(goalProgress)} da meta principal.`);
  }

  return insights.slice(0, 5);
}
