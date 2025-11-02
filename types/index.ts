export type Task = {
  id?: number;
  title: string;
  description: string;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
};

export type AppSettings = {
  userName: string;
  theme: 'light' | 'dark';
};
