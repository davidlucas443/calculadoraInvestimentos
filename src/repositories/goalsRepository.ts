import { getDatabase } from '@/database/client';
import { Goal } from '@/types/domain';

export async function listGoals(): Promise<Goal[]> {
  const database = await getDatabase();
  return database.getAllAsync<Goal>('SELECT * FROM goals ORDER BY dueDate ASC');
}

export async function getGoalById(id: string): Promise<Goal | null> {
  const database = await getDatabase();
  return database.getFirstAsync<Goal>('SELECT * FROM goals WHERE id = ?', [id]);
}

export async function upsertGoal(goal: Goal): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO goals (id, name, description, targetValue, currentValue, dueDate, projectedRate, color)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       name = excluded.name,
       description = excluded.description,
       targetValue = excluded.targetValue,
       currentValue = excluded.currentValue,
       dueDate = excluded.dueDate,
       projectedRate = excluded.projectedRate,
       color = excluded.color`,
    [goal.id, goal.name, goal.description, goal.targetValue, goal.currentValue, goal.dueDate, goal.projectedRate, goal.color]
  );
}

export async function deleteGoal(id: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('DELETE FROM goals WHERE id = ?', [id]);
}
