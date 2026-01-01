
export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export enum TimeSection {
  Morning = 'Morning',
  Afternoon = 'Afternoon',
  Evening = 'Evening'
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  due_date?: string;
  is_completed: boolean;
  notes?: string;
}

export interface Habit {
  id: string;
  title: string;
  target_weekly: number;
  streak: number;
  last_completed?: string;
  color: string;
  logs: string[]; // dates as strings
}

export interface RoutineItem {
  id: string;
  title: string;
  section: TimeSection;
  repeat_days: number[];
  color: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  xp: number;
  level: number;
  avatar_url: string;
}

export type ThemeType = 'PastelBlue' | 'PandaPink' | 'ForestGreen' | 'DarkMode';

export interface AppSettings {
  theme: ThemeType;
  notificationsEnabled: boolean;
  securityPin?: string;
}
