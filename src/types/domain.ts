export type ThemeMode = 'light' | 'dark' | 'system';
export type CurrencyCode = 'BRL' | 'USD' | 'EUR';
export type AppLocale = 'pt-BR' | 'en-US';

export type AssetCategory =
  | 'Acoes'
  | 'FIIs'
  | 'ETFs'
  | 'BDRs'
  | 'Tesouro Direto'
  | 'CDB'
  | 'LCI'
  | 'LCA'
  | 'Debentures'
  | 'Cripto'
  | 'Fundos'
  | 'Caixa'
  | 'Conta corrente';

export type TransactionType =
  | 'compra'
  | 'venda'
  | 'dividendo'
  | 'jcp'
  | 'amortizacao'
  | 'transferencia'
  | 'aporte'
  | 'resgate';

export type CashFlowType = 'entrada' | 'saida' | 'dividendo' | 'salario' | 'despesa' | 'investimento';

export interface Asset {
  id: string;
  name: string;
  ticker: string;
  category: AssetCategory;
  institution: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  acquiredAt: string;
  feeRate: number;
  liquidity: string;
  notes: string;
  imageUri?: string | null;
}

export interface Transaction {
  id: string;
  assetId: string | null;
  type: TransactionType;
  title: string;
  date: string;
  amount: number;
  quantity: number;
  price: number;
  institution: string;
  category: AssetCategory | string;
  note: string;
}

export interface Goal {
  id: string;
  name: string;
  description: string;
  targetValue: number;
  currentValue: number;
  dueDate: string;
  projectedRate: number;
  color: string;
}

export interface CashFlowEntry {
  id: string;
  type: CashFlowType;
  title: string;
  amount: number;
  date: string;
  category: string;
  note: string;
}

export interface AppSettings {
  themeMode: ThemeMode;
  currency: CurrencyCode;
  locale: AppLocale;
  biometricEnabled: boolean;
  pinEnabled: boolean;
  pinHash: string | null;
}

export interface BreakdownItem {
  label: string;
  value: number;
  percentage: number;
}

export interface SeriesPoint {
  label: string;
  value: number;
}

export interface DashboardSnapshot {
  totalPatrimony: number;
  investedValue: number;
  currentValue: number;
  profitValue: number;
  profitPercent: number;
  dividendsReceived: number;
  dividendsProjected: number;
  monthlyContributions: number;
  categories: BreakdownItem[];
  institutions: BreakdownItem[];
  assets: BreakdownItem[];
  dailySeries: SeriesPoint[];
  weeklySeries: SeriesPoint[];
  monthlySeries: SeriesPoint[];
  annualSeries: SeriesPoint[];
  historicalSeries: SeriesPoint[];
  insights: string[];
  goalProgress?: number;
}
