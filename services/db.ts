import * as SQLite from 'expo-sqlite';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { Task } from '../types';

// Mobile SQLite database
const db: any = Platform.OS !== 'web' ? SQLite.openDatabaseSync('tasks.db') : null;

// Web fallback storage key
const STORAGE_KEY = 'tasks_storage';

// Initialize database (mobile only)
export const initDb = () => {
  if (Platform.OS === 'web') return;

  db.transaction((tx: any) => {
    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        priority TEXT NOT NULL,
        completed INTEGER NOT NULL
      );`
    );
  });
};

// Add task
export const addTask = async (task: Task, callback?: () => void) => {
  if (Platform.OS === 'web') {
    const existing = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks: Task[] = existing ? JSON.parse(existing) : [];
    const newTask = { ...task, id: Date.now() };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify([...tasks, newTask]));
    callback?.();
    return;
  }

  db.transaction((tx: any) => {
    tx.executeSql(
      'INSERT INTO tasks (title, description, priority, completed) VALUES (?, ?, ?, ?);',
      [task.title, task.description, task.priority, task.completed ? 1 : 0],
      () => callback?.()
    );
  });
};

// Get all tasks
export const getTasks = async (callback: (tasks: Task[]) => void) => {
  if (Platform.OS === 'web') {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks: Task[] = stored ? JSON.parse(stored) : [];
    callback(tasks);
    return;
  }

  db.transaction((tx: any) => {
    tx.executeSql(
      'SELECT * FROM tasks;',
      [],
      (_: any, result: any) => {
        callback(result.rows._array as Task[]);
      }
    );
  });
};

// Update task
export const updateTask = async (task: Task, callback?: () => void) => {
  if (Platform.OS === 'web') {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks: Task[] = stored ? JSON.parse(stored) : [];
    const updatedTasks = tasks.map(t => (t.id === task.id ? task : t));
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
    callback?.();
    return;
  }

  db.transaction((tx: any) => {
    tx.executeSql(
      'UPDATE tasks SET title=?, description=?, priority=?, completed=? WHERE id=?;',
      [task.title, task.description, task.priority, task.completed ? 1 : 0, task.id],
      () => callback?.()
    );
  });
};

// Delete task
export const deleteTask = async (id: number, callback?: () => void) => {
  if (Platform.OS === 'web') {
    const stored = await AsyncStorage.getItem(STORAGE_KEY);
    const tasks: Task[] = stored ? JSON.parse(stored) : [];
    const filtered = tasks.filter(t => t.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    callback?.();
    return;
  }

  db.transaction((tx: any) => {
    tx.executeSql('DELETE FROM tasks WHERE id=?;', [id], () => callback?.());
  });
};
