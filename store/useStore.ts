
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, Habit, RoutineItem, UserProfile, ThemeType, Priority, TimeSection } from '../types';

interface AppState {
  profile: UserProfile;
  tasks: Task[];
  habits: Habit[];
  routines: RoutineItem[];
  theme: ThemeType;
  isLocked: boolean;
  
  // Actions
  addXP: (amount: number) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addTask: (task: Omit<Task, 'id' | 'is_completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addHabit: (habit: Omit<Habit, 'id' | 'streak' | 'logs'>) => void;
  logHabit: (id: string) => void;
  addRoutine: (routine: Omit<RoutineItem, 'id'>) => void;
  deleteRoutine: (id: string) => void;
  setTheme: (theme: ThemeType) => void;
  setLockStatus: (status: boolean) => void;
  resetApp: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      profile: {
        id: '1',
        full_name: 'Panda Friend',
        xp: 120,
        level: 2,
        avatar_url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Arijit'
      },
      tasks: [
        { id: '1', title: 'Start my productive journey', priority: Priority.High, is_completed: false },
        { id: '2', title: 'Drink water', priority: Priority.Medium, is_completed: true },
      ],
      habits: [
        { id: '1', title: 'Daily Reading', target_weekly: 7, streak: 3, color: '#60A5FA', logs: [] },
      ],
      routines: [
        { id: '1', title: 'Morning Bamboo Tea', section: TimeSection.Morning, repeat_days: [1,2,3,4,5], color: '#FBBF24' },
      ],
      theme: 'PastelBlue',
      isLocked: false,

      addXP: (amount) => {
        set((state) => {
          const newXP = state.profile.xp + amount;
          const newLevel = Math.floor(newXP / 100) + 1;
          return { profile: { ...state.profile, xp: newXP, level: newLevel } };
        });
      },

      updateProfile: (updates) => {
        set((state) => ({
          profile: { ...state.profile, ...updates }
        }));
      },

      addTask: (task) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newTask = { ...task, id, is_completed: false };
        set((state) => ({ tasks: [newTask, ...state.tasks] }));
      },

      toggleTask: (id) => set((state) => {
        const task = state.tasks.find(t => t.id === id);
        if (task && !task.is_completed) {
          get().addXP(15);
        }
        return { 
          tasks: state.tasks.map(t => t.id === id ? { ...t, is_completed: !t.is_completed } : t) 
        };
      }),

      deleteTask: (id) => set((state) => ({ tasks: state.tasks.filter(t => t.id !== id) })),

      addHabit: (habit) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newHabit = { ...habit, id, streak: 0, logs: [] };
        set((state) => ({ habits: [...state.habits, newHabit] }));
      },

      logHabit: (id) => set((state) => {
        const today = new Date().toISOString().split('T')[0];
        return {
          habits: state.habits.map(h => {
            if (h.id === id && !h.logs.includes(today)) {
              get().addXP(25);
              return { ...h, streak: h.streak + 1, logs: [...h.logs, today] };
            }
            return h;
          })
        };
      }),

      addRoutine: (routine) => {
        const id = Math.random().toString(36).substr(2, 9);
        set((state) => ({ routines: [...state.routines, { ...routine, id }] }));
      },

      deleteRoutine: (id) => set((state) => ({ routines: state.routines.filter(r => r.id !== id) })),

      setTheme: (theme) => set({ theme }),
      setLockStatus: (status) => set({ isLocked: status }),

      resetApp: () => {
        localStorage.removeItem('planpanda-storage');
        window.location.reload();
      }
    }),
    { name: 'planpanda-storage' }
  )
);
