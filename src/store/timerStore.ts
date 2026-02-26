
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

interface TimerState {
    mode: TimerMode;
    timeLeft: number;
    isRunning: boolean;
    settings: {
        focusDuration: number;
        shortBreakDuration: number;
        longBreakDuration: number;
    };
    setMode: (mode: TimerMode) => void;
    setTimeLeft: (time: number) => void;
    setIsRunning: (isRunning: boolean) => void;
    resetTimer: () => void;
}

const DEFAULT_SETTINGS = {
    focusDuration: 25 * 60,
    shortBreakDuration: 5 * 60,
    longBreakDuration: 15 * 60,
};

export const useTimerStore = create<TimerState>()(
    persist(
        (set, get) => ({
            mode: 'focus',
            timeLeft: DEFAULT_SETTINGS.focusDuration,
            isRunning: false,
            settings: DEFAULT_SETTINGS,
            setMode: (mode) => {
                const { settings } = get();
                let newTime;
                switch (mode) {
                    case 'shortBreak': newTime = settings.shortBreakDuration; break;
                    case 'longBreak': newTime = settings.longBreakDuration; break;
                    default: newTime = settings.focusDuration;
                }
                set({ mode, timeLeft: newTime, isRunning: false });
            },
            setTimeLeft: (time) => set({ timeLeft: time }),
            setIsRunning: (isRunning) => set({ isRunning }),
            resetTimer: () => {
                const { mode, settings } = get();
                let newTime;
                switch (mode) {
                    case 'shortBreak': newTime = settings.shortBreakDuration; break;
                    case 'longBreak': newTime = settings.longBreakDuration; break;
                    default: newTime = settings.focusDuration;
                }
                set({ timeLeft: newTime, isRunning: false });
            }
        }),
        {
            name: 'studyflow-timer',
            partialize: (state) => ({ settings: state.settings }), // Only persist settings
        }
    )
);
