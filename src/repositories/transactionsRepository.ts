import { getDatabase } from '@/database/client';
import { Transaction } from '@/types/domain';

interface TransactionRow {
  id: string;
  assetId: string | null;
  type: Transaction['type'];
  title: string;
  date: string;
  amount: number;
  quantity: number;
  price: number;
  institution: string;
  category: string;
  note: string;
}

export async function listTransactions(): Promise<Transaction[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<TransactionRow>('SELECT * FROM transactions ORDER BY date DESC, title ASC');
  return rows as Transaction[];
}

export async function listTransactionsByAsset(assetId: string): Promise<Transaction[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<TransactionRow>('SELECT * FROM transactions WHERE assetId = ? ORDER BY date DESC', [assetId]);
  return rows as Transaction[];
}

export async function upsertTransaction(transaction: Transaction): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO transactions (id, assetId, type, title, date, amount, quantity, price, institution, category, note)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       assetId = excluded.assetId,
       type = excluded.type,
       title = excluded.title,
       date = excluded.date,
       amount = excluded.amount,
       quantity = excluded.quantity,
       price = excluded.price,
       institution = excluded.institution,
       category = excluded.category,
       note = excluded.note`,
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

export async function deleteTransaction(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM transactions WHERE id = ?', [id]);
}
