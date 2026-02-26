
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Task {
    id: string;
    title: string;
    dueDate: string; // ISO date string
    completed: boolean;
    courseId?: string;
}

interface ScheduleState {
    tasks: Task[];
    addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
    toggleTask: (id: string) => void;
    deleteTask: (id: string) => void;
}

export const useScheduleStore = create<ScheduleState>()(
    persist(
        (set) => ({
            tasks: [],
            addTask: (task) => set((state) => ({
                tasks: [...state.tasks, { ...task, id: crypto.randomUUID(), completed: false }]
            })),
            toggleTask: (id) => set((state) => ({
                tasks: state.tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t)
            })),
            deleteTask: (id) => set((state) => ({
                tasks: state.tasks.filter((t) => t.id !== id)
            })),
        }),
        {
            name: 'studyflow-schedule',
        }
    )
);
