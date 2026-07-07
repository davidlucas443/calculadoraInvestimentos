import * as SQLite from 'expo-sqlite';

import { CATEGORIES } from '@/constants';
import { createId } from '@/utils/id';

async function tableCount(database: SQLite.SQLiteDatabase, table: string): Promise<number> {
  const row = await database.getFirstAsync<{ count: number }>(`SELECT COUNT(*) as count FROM ${table}`);
  return row?.count ?? 0;
}

export async function seedDatabase(database: SQLite.SQLiteDatabase): Promise<void> {
  if ((await tableCount(database, 'assets')) > 0) {
    return;
  }

  const assets = [
    {
      id: createId('asset'),
      name: 'Petrobras PN',
      ticker: 'PETR4',
      category: 'Acoes',
      institution: 'XP Investimentos',
      quantity: 320,
      averagePrice: 28.4,
      currentPrice: 35.12,
      acquiredAt: '2023-01-15',
      feeRate: 0.3,
      liquidity: 'Alta',
      notes: 'Posicao tática com dividendos fortes.',
      imageUri: null,
    },
    {
      id: createId('asset'),
      name: 'RBRR11',
      ticker: 'RBRR11',
      category: 'FIIs',
      institution: 'BTG Pactual',
      quantity: 145,
      averagePrice: 95.2,
      currentPrice: 102.4,
      acquiredAt: '2022-09-06',
      feeRate: 0.15,
      liquidity: 'Alta',
      notes: 'Fundo de papel com renda mensal.',
      imageUri: null,
    },
    {
      id: createId('asset'),
      name: 'Tesouro IPCA+ 2035',
      ticker: 'NTNB2035',
      category: 'Tesouro Direto',
      institution: 'Banco do Brasil',
      quantity: 18,
      averagePrice: 4121.5,
      currentPrice: 4350.7,
      acquiredAt: '2021-10-12',
      feeRate: 0.0,
      liquidity: 'Media',
      notes: 'Protecao inflacionaria para objetivos longos.',
      imageUri: null,
    },
    {
      id: createId('asset'),
      name: 'BTC',
      ticker: 'BTC',
      category: 'Cripto',
      institution: 'Carteira fria',
      quantity: 0.42,
      averagePrice: 152000,
      currentPrice: 364000,
      acquiredAt: '2023-03-18',
      feeRate: 0.1,
      liquidity: 'Alta',
      notes: 'Posicao de longo prazo.',
      imageUri: null,
    },
    {
      id: createId('asset'),
      name: 'Caixa operacional',
      ticker: 'CASH',
      category: 'Caixa',
      institution: 'NuConta',
      quantity: 1,
      averagePrice: 38450,
      currentPrice: 38450,
      acquiredAt: '2024-01-02',
      feeRate: 0,
      liquidity: 'Imediata',
      notes: 'Reserva tática e fluxo de oportunidades.',
      imageUri: null,
    },
    {
      id: createId('asset'),
      name: 'ETF global',
      ticker: 'IVVB11',
      category: 'ETFs',
      institution: 'Inter',
      quantity: 90,
      averagePrice: 215.3,
      currentPrice: 255.8,
      acquiredAt: '2022-04-20',
      feeRate: 0.2,
      liquidity: 'Alta',
      notes: 'Exposição internacional dolarizada.',
      imageUri: null,
    },
  ];

  for (const asset of assets) {
    await database.runAsync(
      `INSERT INTO assets (id, name, ticker, category, institution, quantity, averagePrice, currentPrice, acquiredAt, feeRate, liquidity, notes, imageUri)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        asset.id,
        asset.name,
        asset.ticker,
        asset.category,
        asset.institution,
        asset.quantity,
        asset.averagePrice,
        asset.currentPrice,
        asset.acquiredAt,
        asset.feeRate,
        asset.liquidity,
        asset.notes,
        asset.imageUri,
      ]
    );
  }

  const monthlyDates = Array.from({ length: 12 }).map((_, index) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (11 - index));
    return date.toISOString().slice(0, 10);
  });

  const transactions = monthlyDates.flatMap((date, index) => {
    const asset = assets[index % assets.length];

    return [
      {
        id: createId('tx'),
        assetId: asset.id,
        type: 'aporte',
        title: 'Aporte mensal',
        date,
        amount: 1500 + index * 120,
        quantity: 1,
        price: 1500 + index * 120,
        institution: asset.institution,
        category: asset.category,
        note: 'Aporte recorrente do mês.',
      },
      {
        id: createId('tx'),
        assetId: asset.id,
        type: 'dividendo',
        title: 'Provento recebido',
        date,
        amount: 180 + index * 15,
        quantity: 0,
        price: 0,
        institution: asset.institution,
        category: asset.category,
        note: 'Distribuição recorrente.',
      },
    ];
  });

  for (const transaction of transactions) {
    await database.runAsync(
      `INSERT INTO transactions (id, assetId, type, title, date, amount, quantity, price, institution, category, note)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        transaction.id,
        transaction.assetId,
        transaction.type,
        transaction.title,
        transaction.date,
        transaction.amount,
        transaction.quantity,
        transaction.price,
        transaction.institution,
        transaction.category,
        transaction.note,
      ]
    );
  }

  const goals = [
    {
      id: createId('goal'),
      name: 'Reserva de emergencia',
      description: 'Formar 12 meses de custo de vida em ativos conservadores.',
      targetValue: 120000,
      currentValue: 74350,
      dueDate: '2027-12-31',
      projectedRate: 8.5,
      color: '#22d3ee',
    },
    {
      id: createId('goal'),
      name: 'Carro',
      description: 'Entrada para compra do proximo carro.',
      targetValue: 90000,
      currentValue: 61200,
      dueDate: '2026-12-31',
      projectedRate: 6.2,
      color: '#34d399',
    },
    {
      id: createId('goal'),
      name: 'Aposentadoria',
      description: 'Acumular patrimonio para renda passiva de longo prazo.',
      targetValue: 2500000,
      currentValue: 714500,
      dueDate: '2040-12-31',
      projectedRate: 10.2,
      color: '#fbbf24',
    },
  ];

  for (const goal of goals) {
    await database.runAsync(
      `INSERT INTO goals (id, name, description, targetValue, currentValue, dueDate, projectedRate, color)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [goal.id, goal.name, goal.description, goal.targetValue, goal.currentValue, goal.dueDate, goal.projectedRate, goal.color]
    );
  }

  const cashFlow = [
    { type: 'salario', title: 'Salario', amount: 12500, category: 'Renda', note: 'Remuneracao mensal' },
    { type: 'despesa', title: 'Moradia', amount: -3200, category: 'Despesas fixas', note: 'Aluguel e condominio' },
    { type: 'investimento', title: 'Aportes', amount: -4100, category: 'Investimentos', note: 'Reforco de carteira' },
    { type: 'dividendo', title: 'Dividendos', amount: 684, category: 'Proventos', note: 'Recebidos no mes' },
    { type: 'entrada', title: 'Freelance', amount: 1850, category: 'Receita extra', note: 'Projeto recorrente' },
    { type: 'saida', title: 'Lazer', amount: -740, category: 'Pessoal', note: 'Viagem curta' },
  ];

  for (const [index, item] of cashFlow.entries()) {
    const date = new Date();
    date.setDate(date.getDate() - index * 7);

    await database.runAsync(
      `INSERT INTO cash_flows (id, type, title, amount, date, category, note)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [createId('cash'), item.type, item.title, item.amount, date.toISOString(), item.category, item.note]
    );
  }
}
