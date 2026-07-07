import { getDatabase } from '@/database/client';
import { CashFlowEntry } from '@/types/domain';

export async function listCashFlowEntries(): Promise<CashFlowEntry[]> {
  const database = await getDatabase();
  return database.getAllAsync<CashFlowEntry>('SELECT * FROM cash_flows ORDER BY date DESC');
}

export async function upsertCashFlowEntry(entry: CashFlowEntry): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO cash_flows (id, type, title, amount, date, category, note)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       type = excluded.type,
       title = excluded.title,
       amount = excluded.amount,
       date = excluded.date,
       category = excluded.category,
       note = excluded.note`,
    [entry.id, entry.type, entry.title, entry.amount, entry.date, entry.category, entry.note]
  );
}

export async function deleteCashFlowEntry(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM cash_flows WHERE id = ?', [id]);
}
