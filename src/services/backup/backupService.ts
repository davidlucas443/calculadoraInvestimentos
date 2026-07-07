import * as FileSystem from 'expo-file-system/legacy';
import * as DocumentPicker from 'expo-document-picker';

import { listAssets, upsertAsset, deleteAsset } from '@/repositories/assetsRepository';
import { listCashFlowEntries, upsertCashFlowEntry, deleteCashFlowEntry } from '@/repositories/cashFlowRepository';
import { listGoals, upsertGoal, deleteGoal } from '@/repositories/goalsRepository';
import { listTransactions, upsertTransaction, deleteTransaction } from '@/repositories/transactionsRepository';
import { Asset, CashFlowEntry, Goal, Transaction } from '@/types/domain';

interface BackupPayload {
  version: number;
  createdAt: string;
  assets: Asset[];
  goals: Goal[];
  transactions: Transaction[];
  cashFlows: CashFlowEntry[];
}

export async function createBackupFile(): Promise<string> {
  const payload: BackupPayload = {
    version: 1,
    createdAt: new Date().toISOString(),
    assets: await listAssets(),
    goals: await listGoals(),
    transactions: await listTransactions(),
    cashFlows: await listCashFlowEntries(),
  };

  const uri = `${FileSystem.documentDirectory}patrimonios-backup-${Date.now()}.json`;
  await FileSystem.writeAsStringAsync(uri, JSON.stringify(payload, null, 2));
  return uri;
}

export async function pickBackupFile(): Promise<string | null> {
  const result = await DocumentPicker.getDocumentAsync({ type: 'application/json', copyToCacheDirectory: true });

  if (result.canceled) {
    return null;
  }

  return result.assets[0]?.uri ?? null;
}

export async function restoreFromBackupUri(uri: string): Promise<void> {
  const content = await FileSystem.readAsStringAsync(uri);
  const payload = JSON.parse(content) as BackupPayload;

  for (const asset of await listAssets()) {
    await deleteAsset(asset.id);
  }

  for (const goal of await listGoals()) {
    await deleteGoal(goal.id);
  }

  for (const transaction of await listTransactions()) {
    await deleteTransaction(transaction.id);
  }

  for (const cashFlow of await listCashFlowEntries()) {
    await deleteCashFlowEntry(cashFlow.id);
  }

  for (const asset of payload.assets) await upsertAsset(asset);
  for (const goal of payload.goals) await upsertGoal(goal);
  for (const transaction of payload.transactions) await upsertTransaction(transaction);
  for (const cashFlow of payload.cashFlows) await upsertCashFlowEntry(cashFlow);
}
