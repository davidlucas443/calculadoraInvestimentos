import { AppLocale, CurrencyCode } from '@/types/domain';

export function formatCurrency(value: number, currency: CurrencyCode = 'BRL', locale: AppLocale = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, locale: AppLocale = 'pt-BR', digits = 2): string {
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatPercent(value: number, digits = 1, locale: AppLocale = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'percent',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value / 100);
}

export function formatCompactCurrency(value: number, currency: CurrencyCode = 'BRL', locale: AppLocale = 'pt-BR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatDate(date: string | Date, locale: AppLocale = 'pt-BR'): string {
  const value = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(value);
}

export function formatMonthLabel(date: string | Date, locale: AppLocale = 'pt-BR'): string {
  const value = typeof date === 'string' ? new Date(date) : date;

  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: '2-digit',
  }).format(value);
}
