// types/index.ts
export type Category = 'Work' | 'Personal' | 'Health' | 'Other';

export type Task = {
  id?: number; // optional because new tasks don't have an id yet
  title: string;
  description?: string;
  priority: 'High' | 'Medium' | 'Low';
  category: Category;
  completed: boolean;
};

export type AppSettings = {
  userName: string;
  theme: 'light' | 'dark';
};
