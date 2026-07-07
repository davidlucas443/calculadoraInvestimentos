export function calculateCompoundInterest(params: {
  principal: number;
  monthlyContribution: number;
  monthlyRate: number;
  months: number;
}): { futureValue: number; totalContributions: number; gain: number } {
  let balance = params.principal;

  for (let index = 0; index < params.months; index += 1) {
    balance = balance * (1 + params.monthlyRate / 100) + params.monthlyContribution;
  }

  const totalContributions = params.principal + params.monthlyContribution * params.months;

  return {
    futureValue: balance,
    totalContributions,
    gain: balance - totalContributions,
  };
}

export function calculateDividendYield(params: { annualDividends: number; investedValue: number }): number {
  if (params.investedValue === 0) return 0;
  return (params.annualDividends / params.investedValue) * 100;
}

export function calculateAveragePrice(params: { totalValue: number; quantity: number }): number {
  if (params.quantity === 0) return 0;
  return params.totalValue / params.quantity;
}

export function calculateRentability(params: { investedValue: number; currentValue: number }): { value: number; percent: number } {
  const value = params.currentValue - params.investedValue;
  const percent = params.investedValue === 0 ? 0 : (value / params.investedValue) * 100;

  return { value, percent };
}

export function calculateFuturePatrimony(params: {
  currentValue: number;
  monthlyContribution: number;
  annualRate: number;
  years: number;
}): number {
  const months = params.years * 12;
  return calculateCompoundInterest({
    principal: params.currentValue,
    monthlyContribution: params.monthlyContribution,
    monthlyRate: params.annualRate / 12,
    months,
  }).futureValue;
}

export function calculateFireTarget(params: { annualExpenses: number; safeWithdrawalRate: number }): number {
  if (params.safeWithdrawalRate === 0) return 0;
  return params.annualExpenses / (params.safeWithdrawalRate / 100);
}

export function calculateCdiProjection(params: { investedValue: number; annualCdiRate: number; cdiPercent: number; months: number }): number {
  return calculateCompoundInterest({
    principal: params.investedValue,
    monthlyContribution: 0,
    monthlyRate: (params.annualCdiRate * (params.cdiPercent / 100)) / 12,
    months: params.months,
  }).futureValue;
}

export function calculateIpcaProjection(params: { investedValue: number; annualRate: number; months: number }): number {
  return calculateCompoundInterest({
    principal: params.investedValue,
    monthlyContribution: 0,
    monthlyRate: params.annualRate / 12,
    months: params.months,
  }).futureValue;
}
