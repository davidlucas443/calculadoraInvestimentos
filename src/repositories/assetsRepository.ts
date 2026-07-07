import { getDatabase } from '@/database/client';
import { Asset } from '@/types/domain';

interface AssetRow {
  id: string;
  name: string;
  ticker: string;
  category: string;
  institution: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  acquiredAt: string;
  feeRate: number;
  liquidity: string;
  notes: string;
  imageUri: string | null;
}

function mapAsset(row: AssetRow): Asset {
  return {
    ...row,
    imageUri: row.imageUri,
    category: row.category as Asset['category'],
  };
}

export async function listAssets(): Promise<Asset[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<AssetRow>('SELECT * FROM assets ORDER BY currentPrice * quantity DESC');
  return rows.map(mapAsset);
}

export async function getAssetById(id: string): Promise<Asset | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<AssetRow>('SELECT * FROM assets WHERE id = ?', [id]);
  return row ? mapAsset(row) : null;
}

export async function upsertAsset(asset: Asset): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO assets (id, name, ticker, category, institution, quantity, averagePrice, currentPrice, acquiredAt, feeRate, liquidity, notes, imageUri)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       name = excluded.name,
       ticker = excluded.ticker,
       category = excluded.category,
       institution = excluded.institution,
       quantity = excluded.quantity,
       averagePrice = excluded.averagePrice,
       currentPrice = excluded.currentPrice,
       acquiredAt = excluded.acquiredAt,
       feeRate = excluded.feeRate,
       liquidity = excluded.liquidity,
       notes = excluded.notes,
       imageUri = excluded.imageUri`,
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
      asset.imageUri ?? null,
    ]
  );
}

export async function deleteAsset(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM assets WHERE id = ?', [id]);
}
