
import { useState } from 'react';
import { useScheduleStore } from '../store/scheduleStore';
import { Plus, Check, Circle, Trash2, Calendar as CalIcon, CalendarDays } from 'lucide-react';
import clsx from 'clsx';
import { format } from 'date-fns';

export default function Schedule() {
    const { tasks, addTask, toggleTask, deleteTask } = useScheduleStore();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [showInput, setShowInput] = useState(false);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        addTask({
            title: newTaskTitle,
            dueDate: new Date().toISOString(),
        });
        setNewTaskTitle('');
        setShowInput(false);
    };

    const sortedTasks = [...tasks].sort((a, b) => Number(a.completed) - Number(b.completed));

    return (
        <div className="animate-in max-w-4xl mx-auto">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="h1">Schedule</h1>
                    <p className="text-muted">Stay on top of your deadlines.</p>
                </div>
                <button
                    onClick={() => setShowInput(!showInput)}
                    className={clsx("btn", showInput ? "bg-white/10" : "btn-primary")}
                >
                    <Plus size={18} /> New Task
                </button>
            </div>

            {showInput && (
                <form onSubmit={handleAddTask} className="glass-panel p-2 pl-4 flex items-center gap-3 mb-8 animate-in ring-1 ring-blue-500/50">
                    <CalendarDays size={20} className="text-blue-400" />
                    <input
                        type="text"
                        className="flex-1 bg-transparent border-none outline-none text-lg text-white placeholder-white/30 h-10"
                        placeholder="What needs to be done?"
                        value={newTaskTitle}
                        onChange={e => setNewTaskTitle(e.target.value)}
                        autoFocus
                    />
                    <button type="submit" className="btn btn-primary my-1 mr-1">Add Task</button>
                </form>
            )}

            <div className="flex flex-col gap-3">
                {sortedTasks.length === 0 ? (
                    <div className="glass-panel flex flex-col items-center justify-center py-24 text-muted border-dashed border-white/10">
                        <CalIcon size={48} className="mx-auto mb-4 opacity-20" />
                        <p>No tasks scheduled. Enjoy your free time!</p>
                    </div>
                ) : (
                    sortedTasks.map(task => (
                        <div
                            key={task.id}
                            className={clsx(
                                "glass-panel p-4 flex items-center justify-between group transition-all hover:border-white/20",
                                task.completed ? "bg-white/[0.02] border-transparent" : "hover:bg-white/[0.08]"
                            )}
                        >
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => toggleTask(task.id)}
                                    className={clsx(
                                        "w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                                        task.completed
                                            ? "bg-green-500 border-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.4)]"
                                            : "border-white/30 hover:border-white/60 hover:bg-white/10"
                                    )}
                                >
                                    {task.completed && <Check size={14} strokeWidth={4} />}
                                </button>

                                <span className={clsx(
                                    "text-lg transition-all",
                                    task.completed ? "line-through text-muted opacity-50" : "text-white"
                                )}>
                                    {task.title}
                                </span>
                            </div>

                            <div className="flex items-center gap-6">
                                <span className="text-xs font-medium text-muted bg-white/5 px-2 py-1 rounded-md border border-white/5">
                                    {format(new Date(task.dueDate), 'MMM d')}
                                </span>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="text-muted hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white/5 rounded-full"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
