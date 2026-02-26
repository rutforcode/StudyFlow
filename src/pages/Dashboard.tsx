
import { useNavigate } from 'react-router-dom';
import { useCourseStore } from '../store/courseStore';
import { BookOpen, Calendar, Clock, ArrowRight, Play } from 'lucide-react';

export default function Dashboard() {
    const { courses } = useCourseStore();
    const navigate = useNavigate();

    return (
        <div className="animate-in max-w-7xl mx-auto">
            <header className="mb-10">
                <h1 className="h1">Dashboard</h1>
                <p className="text-muted">Your personal study command center.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Course Stats Glass Card */}
                <div
                    className="glass-panel p-6 cursor-pointer group hover:bg-white/5 transition-all"
                    onClick={() => navigate('/courses')}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 backdrop-blur-md">
                            <BookOpen size={24} />
                        </div>
                        <ArrowRight size={20} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                    </div>
                    <h3 className="text-muted uppercase text-xs font-bold tracking-wider mb-1">Active Courses</h3>
                    <p className="text-4xl font-bold text-white mb-2">{courses.length}</p>
                    <p className="text-sm text-muted">
                        {courses.length > 0 ? `${courses.length} courses in progress` : 'Start by adding a course'}
                    </p>
                </div>

                {/* Schedule Glass Card */}
                <div
                    className="glass-panel p-6 cursor-pointer group hover:bg-white/5 transition-all"
                    onClick={() => navigate('/schedule')}
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 backdrop-blur-md">
                            <Calendar size={24} />
                        </div>
                        <ArrowRight size={20} className="text-muted opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                    </div>
                    <h3 className="text-muted uppercase text-xs font-bold tracking-wider mb-1">Schedule</h3>
                    <p className="text-xl font-medium text-white mb-2 mt-2">No upcoming tasks</p>
                    <p className="text-sm text-muted">Plan your week ahead</p>
                </div>

                {/* Timer Glass Card */}
                <div
                    className="glass-panel p-6 cursor-pointer group hover:bg-white/5 transition-all relative overflow-hidden"
                    onClick={() => navigate('/timer')}
                >
                    {/* Subtle Glow Background */}
                    <div className="absolute -right-10 -top-10 w-40 h-40 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-xl bg-green-500/20 text-green-400 backdrop-blur-md">
                            <Clock size={24} />
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-900/30 border border-green-500/20 backdrop-blur-md">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-[10px] uppercase font-bold text-green-400">Ready</span>
                        </div>
                    </div>

                    <h3 className="text-muted uppercase text-xs font-bold tracking-wider mb-1">Pomodoro</h3>
                    <div className="flex items-end gap-2 mt-2 mb-4">
                        <span className="text-4xl font-mono font-bold text-white">25:00</span>
                        <span className="text-sm text-muted mb-1">min</span>
                    </div>

                    <button className="btn btn-primary w-full group-hover:scale-[1.02]">
                        <Play size={16} fill="white" /> Start Session
                    </button>
                </div>
            </div>
        </div>
    );
}
