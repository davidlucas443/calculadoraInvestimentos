import { BreakdownItem, DashboardSnapshot, SeriesPoint } from '@/types/domain';
import { average, percentage, roundTo, sum } from '@/utils/math';
import { listAssets } from '@/repositories/assetsRepository';
import { listCashFlowEntries } from '@/repositories/cashFlowRepository';
import { listGoals } from '@/repositories/goalsRepository';
import { listTransactions } from '@/repositories/transactionsRepository';
import { buildInsights } from '@/services/insights/insightService';

function buildBreakdown<T extends { value: number; label: string }>(items: T[]): BreakdownItem[] {
  const total = sum(items.map((item) => item.value));
  return items
    .filter((item) => item.value > 0)
    .sort((left, right) => right.value - left.value)
    .map((item) => ({ label: item.label, value: item.value, percentage: percentage(item.value, total) }));
}

function buildSeriesFromAssets(baseValue: number, multiplier: number, labels: string[]): SeriesPoint[] {
  return labels.map((label, index) => ({
    label,
    value: roundTo(baseValue * (1 + index * multiplier), 2),
  }));
}

function buildLabels(prefix: string, count: number): string[] {
  return Array.from({ length: count }).map((_, index) => `${prefix} ${index + 1}`);
}

export async function getDashboardSnapshot(): Promise<DashboardSnapshot & { goalProgress: number }> {
  const [assets, transactions, goals, cashFlows] = await Promise.all([
    listAssets(),
    listTransactions(),
    listGoals(),
    listCashFlowEntries(),
  ]);

  const investedValue = roundTo(sum(assets.map((asset) => asset.quantity * asset.averagePrice)));
  const currentValue = roundTo(sum(assets.map((asset) => asset.quantity * asset.currentPrice)));
  const totalPatrimony = currentValue;
  const profitValue = roundTo(currentValue - investedValue);
  const profitPercent = investedValue === 0 ? 0 : (profitValue / investedValue) * 100;
  const dividendsReceived = roundTo(
    sum(transactions.filter((transaction) => ['dividendo', 'jcp', 'amortizacao'].includes(transaction.type)).map((transaction) => transaction.amount))
  );
  const dividendsProjected = roundTo(
    average(assets.map((asset) => asset.currentPrice * asset.quantity * 0.018))
  );
  const monthlyContributions = roundTo(
    sum(cashFlows.filter((entry) => entry.type === 'investimento').map((entry) => Math.abs(entry.amount)))
  );

  const categories = buildBreakdown(
    assets.reduce<Array<{ label: string; value: number }>>((result, asset) => {
      const existing = result.find((item) => item.label === asset.category);
      const assetValue = asset.quantity * asset.currentPrice;

      if (existing) {
        existing.value += assetValue;
      } else {
        result.push({ label: asset.category, value: assetValue });
      }

      return result;
    }, [])
  );

  const institutions = buildBreakdown(
    assets.reduce<Array<{ label: string; value: number }>>((result, asset) => {
      const existing = result.find((item) => item.label === asset.institution);
      const assetValue = asset.quantity * asset.currentPrice;

      if (existing) {
        existing.value += assetValue;
      } else {
        result.push({ label: asset.institution, value: assetValue });
      }

      return result;
    }, [])
  );

  const assetsBreakdown = buildBreakdown(
    assets.map((asset) => ({
      label: asset.ticker,
      value: asset.quantity * asset.currentPrice,
    }))
  );

  const goalProgress = goals.length ? goals[0].currentValue / goals[0].targetValue : 0;

  const dailySeries = buildSeriesFromAssets(currentValue * 0.96, 0.008, buildLabels('Dia', 7));
  const weeklySeries = buildSeriesFromAssets(currentValue * 0.93, 0.012, buildLabels('Semana', 8));
  const monthlySeries = buildSeriesFromAssets(currentValue * 0.9, 0.015, buildLabels('Mês', 12));
  const annualSeries = buildSeriesFromAssets(currentValue * 0.8, 0.05, buildLabels('Ano', 5));
  const historicalSeries = buildSeriesFromAssets(currentValue * 0.62, 0.09, buildLabels('Hist', 10));

  const snapshot = {
    totalPatrimony,
    investedValue,
    currentValue,
    profitValue,
    profitPercent,
    dividendsReceived,
    dividendsProjected,
    monthlyContributions,
    categories,
    institutions,
    assets: assetsBreakdown,
    dailySeries,
    weeklySeries,
    monthlySeries,
    annualSeries,
    historicalSeries,
    insights: [],
    goalProgress,
  };

  return {
    ...snapshot,
    insights: buildInsights(snapshot),
  };
}
