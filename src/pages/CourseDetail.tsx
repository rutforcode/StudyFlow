
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourseStore } from '../store/courseStore';
import { ArrowLeft, Plus, Trash2, Check, ChevronDown, ChevronRight, PieChart } from 'lucide-react';
import clsx from 'clsx';

export default function CourseDetail() {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const {
        courses,
        addTopic,
        deleteTopic,
        toggleTopic,
        addSubtopic,
        deleteSubtopic,
        toggleSubtopic
    } = useCourseStore();

    const course = courses.find((c) => c.id === courseId);
    const [newTopicTitle, setNewTopicTitle] = useState('');
    const [addingTopic, setAddingTopic] = useState(false);
    const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
    const [subtopicInputs, setSubtopicInputs] = useState<Record<string, string>>({});
    const [addingSubtopicTo, setAddingSubtopicTo] = useState<string | null>(null);

    if (!course) {
        return (
            <div className="flex flex-col items-center justify-center h-full max-w-lg mx-auto text-center">
                <h2 className="h2 mb-4">Course Not Found</h2>
                <button onClick={() => navigate('/courses')} className="btn btn-primary">Back to Courses</button>
            </div>
        );
    }

    const topics = course.topics || [];
    const totalItems = topics.reduce((acc, topic) => acc + 1 + topic.subtopics.length, 0);
    const completedItems = topics.reduce((acc, topic) => {
        const topicCompleted = topic.completed ? 1 : 0;
        const subtopicsCompleted = topic.subtopics.filter(s => s.completed).length;
        return acc + topicCompleted + subtopicsCompleted;
    }, 0);

    const progressPercent = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

    const handleAddTopic = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTopicTitle.trim()) return;
        addTopic(course.id, newTopicTitle);
        setNewTopicTitle('');
        setAddingTopic(false);
    };

    const handleAddSubtopic = (topicId: string) => {
        const title = subtopicInputs[topicId];
        if (!title?.trim()) return;
        addSubtopic(course.id, topicId, title);
        setSubtopicInputs(prev => ({ ...prev, [topicId]: '' }));
        setAddingSubtopicTo(null);
        if (!expandedTopics.has(topicId)) {
            toggleExpanded(topicId);
        }
    };

    const toggleExpanded = (topicId: string) => {
        const newSet = new Set(expandedTopics);
        if (newSet.has(topicId)) {
            newSet.delete(topicId);
        } else {
            newSet.add(topicId);
        }
        setExpandedTopics(newSet);
    };

    return (
        <div className="animate-in max-w-5xl mx-auto pb-12">
            {/* Glass Header */}
            <div className="glass-panel p-8 mb-8 relative overflow-hidden">
                {/* Glow behind header */}
                <div
                    className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
                    style={{ backgroundColor: course.color }}
                />

                <button
                    onClick={() => navigate('/courses')}
                    className="flex items-center text-muted hover:text-white mb-6 transition-colors group text-sm"
                >
                    <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Courses
                </button>

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 relative z-10">
                    <div>
                        <div className="flex items-center gap-3 mb-3">
                            <span
                                className="text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md border border-white/10"
                                style={{ backgroundColor: `${course.color}20`, color: course.color }}
                            >
                                {course.code || 'CODE'}
                            </span>
                        </div>
                        <h1 className="text-4xl font-bold tracking-tight mb-2">{course.title}</h1>
                        <p className="text-muted text-lg">Manage your topics and track detailed progress.</p>
                    </div>

                    <div className="flex flex-col items-end min-w-[200px]">
                        <div className="text-5xl font-bold font-mono tracking-tighter" style={{ color: course.color }}>
                            {progressPercent}%
                        </div>
                        <div className="text-sm text-muted uppercase tracking-wider font-semibold mt-1">Completed</div>
                    </div>
                </div>

                {/* Glass Progress Bar */}
                <div className="w-full h-3 bg-black/20 rounded-full mt-8 overflow-hidden backdrop-blur-sm border border-white/5">
                    <div
                        className="h-full transition-all duration-700 ease-out relative"
                        style={{ width: `${progressPercent}%`, backgroundColor: course.color }}
                    >
                        <div className="absolute inset-0 bg-white/20"></div> {/* Gloss */}
                    </div>
                </div>
            </div>

            {/* Topics List */}
            <div className="space-y-4">
                <div className="flex justify-between items-center mb-4 px-2">
                    <h2 className="h2 text-xl">Curriculum</h2>
                    {!addingTopic && (
                        <button onClick={() => setAddingTopic(true)} className="btn btn-primary btn-sm">
                            <Plus size={16} /> Add Topic
                        </button>
                    )}
                </div>

                {addingTopic && (
                    <form onSubmit={handleAddTopic} className="glass-panel p-4 mb-6 animate-in flex gap-3 items-center">
                        <span className="text-muted whitespace-nowrap text-sm font-medium pl-2">New Topic:</span>
                        <input
                            autoFocus
                            type="text"
                            className="glass-input py-2"
                            value={newTopicTitle}
                            onChange={e => setNewTopicTitle(e.target.value)}
                            placeholder="e.g. Chapter 1: Introduction"
                        />
                        <button type="submit" className="btn btn-primary whitespace-nowrap">Add Topic</button>
                        <button type="button" onClick={() => setAddingTopic(false)} className="btn btn-icon">Cancel</button>
                    </form>
                )}

                {topics.length === 0 && !addingTopic ? (
                    <div className="glass-panel flex flex-col items-center justify-center py-16 text-center border-dashed border-white/10">
                        <div className="bg-white/5 p-4 rounded-full mb-4 text-white/20">
                            <PieChart size={32} />
                        </div>
                        <p className="text-muted">No topics yet. Break down your course into manageable chunks.</p>
                    </div>
                ) : (
                    topics.map(topic => (
                        <div key={topic.id} className="glass-panel p-0 overflow-hidden group">
                            {/* Topic Header */}
                            <div className="p-4 flex items-center gap-4 bg-white/0 hover:bg-white/5 transition-colors">
                                <button
                                    onClick={() => toggleExpanded(topic.id)}
                                    className="p-1 text-muted hover:text-white transition-colors"
                                >
                                    {expandedTopics.has(topic.id) ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                </button>

                                <button
                                    onClick={() => toggleTopic(course.id, topic.id)}
                                    className={clsx(
                                        "w-6 h-6 rounded-full border flex items-center justify-center transition-all shadow-sm",
                                        topic.completed
                                            ? `bg-${course.color} border-transparent text-black`
                                            : "border-white/20 hover:border-white/40 bg-white/5"
                                    )}
                                    style={topic.completed ? { backgroundColor: course.color } : {}}
                                >
                                    {topic.completed && <Check size={14} strokeWidth={4} color="rgba(0,0,0,0.8)" />}
                                </button>

                                <span className={clsx(
                                    "flex-1 font-medium text-lg select-none transition-opacity",
                                    topic.completed && "line-through text-muted opacity-50"
                                )}>
                                    {topic.title}
                                </span>

                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => {
                                            setAddingSubtopicTo(topic.id);
                                            if (!expandedTopics.has(topic.id)) toggleExpanded(topic.id);
                                        }}
                                        className="btn text-xs py-1 px-3 h-auto ml-4"
                                    >
                                        <Plus size={12} className="mr-1" /> Subtopic
                                    </button>
                                    <button
                                        onClick={() => deleteTopic(course.id, topic.id)}
                                        className="btn-icon text-muted hover:text-red-400"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </div>

                            {/* Subtopics List */}
                            {(expandedTopics.has(topic.id) || addingSubtopicTo === topic.id) && (
                                <div className="bg-black/20 border-t border-white/5 backdrop-blur-md">
                                    {topic.subtopics.map(subtopic => (
                                        <div key={subtopic.id} className="flex items-center gap-4 py-3 px-4 pl-14 hover:bg-white/5 group/sub transition-colors border-b border-white/5 last:border-0 relative">
                                            {/* Connecting line */}
                                            <div className="absolute left-[38px] top-0 bottom-0 w-px bg-white/10" />
                                            <div className="absolute left-[38px] top-1/2 w-3 h-px bg-white/10" />

                                            <button
                                                onClick={() => toggleSubtopic(course.id, topic.id, subtopic.id)}
                                                className={clsx(
                                                    "w-4 h-4 rounded border flex items-center justify-center transition-all z-10",
                                                    subtopic.completed
                                                        ? "border-transparent text-black"
                                                        : "border-white/20 hover:border-white/40 bg-white/5"
                                                )}
                                                style={subtopic.completed ? { backgroundColor: course.color } : {}}
                                            >
                                                {subtopic.completed && <Check size={10} strokeWidth={4} color="rgba(0,0,0,0.8)" />}
                                            </button>
                                            <span className={clsx(
                                                "flex-1 text-sm transition-opacity",
                                                subtopic.completed ? "line-through text-muted opacity-50" : "text-gray-300"
                                            )}>
                                                {subtopic.title}
                                            </span>
                                            <button
                                                onClick={() => deleteSubtopic(course.id, topic.id, subtopic.id)}
                                                className="text-muted hover:text-red-400 opacity-0 group-hover/sub:opacity-100 transition-opacity p-1"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ))}

                                    {/* Add Subtopic Input */}
                                    {addingSubtopicTo === topic.id && (
                                        <div className="py-3 px-4 pl-14 flex gap-2 animate-in bg-white/5">
                                            <input
                                                autoFocus
                                                type="text"
                                                className="glass-input py-1 text-sm bg-black/40"
                                                placeholder="Subtopic title..."
                                                value={subtopicInputs[topic.id] || ''}
                                                onChange={e => setSubtopicInputs(prev => ({ ...prev, [topic.id]: e.target.value }))}
                                                onKeyDown={e => {
                                                    if (e.key === 'Enter') handleAddSubtopic(topic.id);
                                                    if (e.key === 'Escape') setAddingSubtopicTo(null);
                                                }}
                                            />
                                            <button
                                                onClick={() => handleAddSubtopic(topic.id)}
                                                className="btn btn-primary py-1 px-3 text-xs"
                                            >
                                                Add
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
