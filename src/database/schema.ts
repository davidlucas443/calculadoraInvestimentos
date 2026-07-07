import * as SQLite from 'expo-sqlite';

export async function createSchema(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      ticker TEXT NOT NULL,
      category TEXT NOT NULL,
      institution TEXT NOT NULL,
      quantity REAL NOT NULL,
      averagePrice REAL NOT NULL,
      currentPrice REAL NOT NULL,
      acquiredAt TEXT NOT NULL,
      feeRate REAL NOT NULL,
      liquidity TEXT NOT NULL,
      notes TEXT NOT NULL,
      imageUri TEXT
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      assetId TEXT,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      date TEXT NOT NULL,
      amount REAL NOT NULL,
      quantity REAL NOT NULL,
      price REAL NOT NULL,
      institution TEXT NOT NULL,
      category TEXT NOT NULL,
      note TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS goals (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL,
      targetValue REAL NOT NULL,
      currentValue REAL NOT NULL,
      dueDate TEXT NOT NULL,
      projectedRate REAL NOT NULL,
      color TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cash_flows (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      category TEXT NOT NULL,
      note TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );
  `);
}
