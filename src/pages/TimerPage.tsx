
import { useEffect } from 'react';
import { useTimerStore } from '../store/timerStore';
import { Play, Pause, RotateCcw, Coffee, Brain } from 'lucide-react';
import clsx from 'clsx';

export default function TimerPage() {
    const { mode, timeLeft, isRunning, setTimeLeft, setIsRunning, setMode, resetTimer } = useTimerStore();

    useEffect(() => {
        let interval: number;
        if (isRunning && timeLeft > 0) {
            interval = window.setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsRunning(false);
            // Play sound or notification here
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft, setTimeLeft, setIsRunning]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const getProgress = () => {
        const total = mode === 'focus' ? 25 * 60 : (mode === 'shortBreak' ? 5 * 60 : 15 * 60);
        return ((total - timeLeft) / total) * 100;
    };

    // Dynamic colors based on mode
    const getModeColor = () => {
        if (mode === 'focus') return '#32d74b'; // Green
        if (mode === 'shortBreak') return '#0a84ff'; // Blue
        return '#bf5af2'; // Purple
    };

    const modeColor = getModeColor();

    return (
        <div className="flex flex-col items-center justify-center h-full animate-in max-w-2xl mx-auto py-8">

            {/* Mode Switcher */}
            <div className="glass-panel p-1 flex gap-1 mb-12 rounded-full backdrop-blur-xl bg-black/40">
                {[
                    { id: 'focus', label: 'Focus', icon: Brain },
                    { id: 'shortBreak', label: 'Short Break', icon: Coffee },
                    { id: 'longBreak', label: 'Long Break', icon: Coffee }
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setMode(item.id as any)}
                        className={clsx(
                            'px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300',
                            mode === item.id
                                ? 'bg-white/10 text-white shadow-lg shadow-white/5'
                                : 'text-muted hover:text-white hover:bg-white/5'
                        )}
                    >
                        <item.icon size={14} /> {item.label}
                    </button>
                ))}
            </div>

            {/* Timer Circle Container */}
            <div className="relative mb-12">
                {/* Glow Effect */}
                <div
                    className="absolute inset-0 rounded-full blur-[80px] opacity-20 transition-colors duration-700"
                    style={{ backgroundColor: modeColor }}
                />

                <div className="glass-panel rounded-full p-12 relative w-80 h-80 flex items-center justify-center border-white/10 shadow-2xl">
                    <svg className="transform -rotate-90 w-full h-full absolute inset-0">
                        {/* Background Circle */}
                        <circle
                            cx="50%"
                            cy="50%"
                            r="140"
                            stroke="rgba(255,255,255,0.05)"
                            strokeWidth="12"
                            fill="transparent"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="50%"
                            cy="50%"
                            r="140"
                            stroke={modeColor}
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 140}
                            strokeDashoffset={2 * Math.PI * 140 * (getProgress() / 100)}
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_15px_rgba(50,215,75,0.5)] transition-all duration-1000 ease-linear"
                            style={{ filter: `drop-shadow(0 0 10px ${modeColor})` }}
                        />
                    </svg>

                    <div className="flex flex-col items-center z-10">
                        <span className="text-7xl font-bold font-mono tracking-tighter text-white drop-shadow-lg tabular-nums">
                            {formatTime(timeLeft)}
                        </span>
                        <span className="text-muted mt-2 uppercase tracking-widest text-xs font-semibold">
                            {isRunning ? 'Running' : 'Paused'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-6 items-center">
                <button
                    onClick={resetTimer}
                    className="btn btn-icon w-14 h-14 rounded-full border border-white/10 hover:bg-white/10 flex items-center justify-center"
                >
                    <RotateCcw size={20} />
                </button>

                <button
                    onClick={() => setIsRunning(!isRunning)}
                    className="btn w-24 h-24 rounded-full flex items-center justify-center hover:scale-105 transition-all shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/20 group backdrop-blur-md"
                    style={{ backgroundColor: `${modeColor}30` }} // 30% opacity of mode color
                >
                    {isRunning ? (
                        <Pause size={40} className="fill-white text-white" />
                    ) : (
                        <Play size={40} className="fill-white text-white ml-2" />
                    )}
                </button>

                {/* Placeholder for future specific settings */}
                <div className="w-14 h-14" />
            </div>
        </div>
    );
}
