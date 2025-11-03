// services/db.ts
import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';
import { Task } from '../types';

let db: any = null;
let webTasks: Task[] = []; // in-memory fallback for web

// Initialize database for mobile only
if (Platform.OS !== 'web') {
  db = SQLite.openDatabaseSync('tasks.db');

  // Create table if it doesn't exist
  db.transactionSync((tx: any) => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        priority TEXT,
        category TEXT,
        completed INTEGER
      );`
    );
  });
}

// Get all tasks
export const getTasks = async (): Promise<Task[]> => {
  if (Platform.OS === 'web') return webTasks;

  const results: Task[] = [];
  db.transactionSync((tx: any) => {
    const rs = tx.executeSql('SELECT * FROM tasks;');
    for (let i = 0; i < rs.rows.length; i++) {
      const row = rs.rows.item(i);
      results.push({
        ...row,
        completed: row.completed === 1,
      });
    }
  });
  return results;
};

// Add a task
export const addTask = async (task: Task): Promise<void> => {
if (Platform.OS === 'web') {
  const id =
    webTasks.length
      ? Math.max(...webTasks.map((t) => Number(t.id ?? 0))) + 1
      : 1;
  webTasks.push({ ...task, id });
  return;
}


  db.transactionSync((tx: any) => {
    tx.executeSql(
      'INSERT INTO tasks (title, description, priority, category, completed) VALUES (?, ?, ?, ?, ?);',
      [
        task.title,
        task.description ?? '',
        task.priority,
        task.category ?? 'Other',
        task.completed ? 1 : 0,
      ]
    );
  });
};

// Toggle task completion
export const toggleComplete = async (id: number, completed: boolean): Promise<void> => {
  if (Platform.OS === 'web') {
    webTasks = webTasks.map((t) => (t.id === id ? { ...t, completed } : t));
    return;
  }

  db.transactionSync((tx: any) => {
    tx.executeSql('UPDATE tasks SET completed = ? WHERE id = ?;', [completed ? 1 : 0, id]);
  });
};

// Delete a task
export const deleteTask = async (id: number): Promise<void> => {
  if (Platform.OS === 'web') {
    webTasks = webTasks.filter((t) => t.id !== id);
    return;
  }

  db.transactionSync((tx: any) => {
    tx.executeSql('DELETE FROM tasks WHERE id = ?;', [id]);
  });
};
