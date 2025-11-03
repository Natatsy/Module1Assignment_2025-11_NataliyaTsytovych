// types/index.ts
export type Category = 'Work' | 'Personal' | 'Health' | 'Other';

export type Task = {
  id?: number | string;
  title: string;
  description?: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
  category: Category;
};

export type AppSettings = {
  userName: string;
  theme: 'light' | 'dark';
};
