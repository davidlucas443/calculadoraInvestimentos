import * as SQLite from 'expo-sqlite';

import { createSchema } from './schema';
import { seedDatabase } from './seed';

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

async function openDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync('patrimonios.db');
  }

  return databasePromise;
}

export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  const database = await openDatabase();
  await createSchema(database);
  await seedDatabase(database);
  return database;
}
