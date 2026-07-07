import { AssetCategory, CashFlowType, TransactionType } from '@/types/domain';

export const APP_NAME = 'PatrimoniOS';

export const CATEGORIES: AssetCategory[] = [
  'Acoes',
  'FIIs',
  'ETFs',
  'BDRs',
  'Tesouro Direto',
  'CDB',
  'LCI',
  'LCA',
  'Debentures',
  'Cripto',
  'Fundos',
  'Caixa',
  'Conta corrente',
];

export const TRANSACTION_TYPES: TransactionType[] = [
  'compra',
  'venda',
  'dividendo',
  'jcp',
  'amortizacao',
  'transferencia',
  'aporte',
  'resgate',
];

export const CASHFLOW_TYPES: CashFlowType[] = ['entrada', 'saida', 'dividendo', 'salario', 'despesa', 'investimento'];

export const APP_COLORS = {
  background: '#07111f',
  backgroundSoft: '#0b1d33',
  card: 'rgba(10, 21, 40, 0.84)',
  cardBorder: 'rgba(170, 197, 255, 0.18)',
  text: '#f4f7fb',
  muted: '#90a4c1',
  primary: '#7dd3fc',
  primaryDeep: '#0ea5e9',
  accent: '#34d399',
  warning: '#fbbf24',
  danger: '#fb7185',
  success: '#22c55e',
  cyan: '#22d3ee',
  violet: '#a78bfa',
};

export const STORAGE_KEYS = {
  settings: 'patrimonios.settings',
  onboarding: 'patrimonios.onboarding',
};

export const SECURITY_KEYS = {
  pinHash: 'patrimonios.security.pinHash',
  biometricEnabled: 'patrimonios.security.biometricEnabled',
};
