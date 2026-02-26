
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourseStore } from '../store/courseStore';
import { Plus, Trash2, LibraryBig, ChevronRight, LayoutGrid, List, Search } from 'lucide-react';
import clsx from 'clsx';

export default function Courses() {
    const { courses, addCourse, deleteCourse } = useCourseStore();
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCourse, setNewCourse] = useState({ title: '', code: '', color: '#0071e3' });
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');

    const handleAddCourse = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCourse.title) return;
        addCourse({ ...newCourse, evaluations: [] });
        setNewCourse({ title: '', code: '', color: '#0071e3' });
        setIsModalOpen(false);
    };

    const filteredCourses = courses.filter(c =>
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="animate-in max-w-7xl mx-auto px-8 py-6">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-10">
                <div>
                    <h1 className="h1">My Courses</h1>
                    <p className="text-muted text-lg">Manage your academic journey.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={16} color="var(--text-secondary)" />
                        <input
                            type="text"
                            placeholder="Search courses..."
                            className="input-field"
                            style={{ paddingLeft: '36px', width: '240px' }}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* View Toggle */}
                    <div className="glass-panel p-1 flex items-center rounded-lg" style={{ borderRadius: '12px', padding: '4px' }}>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={clsx(
                                "p-2 rounded transition-all",
                                viewMode === 'grid' ? "bg-white shadow-sm" : "hover:bg-black/5"
                            )}
                            style={{ borderRadius: '8px' }}
                        >
                            <LayoutGrid size={18} color={viewMode === 'grid' ? 'black' : 'gray'} />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={clsx(
                                "p-2 rounded transition-all",
                                viewMode === 'list' ? "bg-white shadow-sm" : "hover:bg-black/5"
                            )}
                            style={{ borderRadius: '8px' }}
                        >
                            <List size={18} color={viewMode === 'list' ? 'black' : 'gray'} />
                        </button>
                    </div>

                    <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
                        <Plus size={18} /> New Course
                    </button>
                </div>
            </div>

            {/* Empty State */}
            {courses.length === 0 ? (
                <div className="glass-panel flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300" style={{ background: '#f5f5f7' }}>
                        <LibraryBig size={48} color="#d2d2d7" />
                    </div>
                    <h3 className="h2 mb-2">No courses yet</h3>
                    <p className="text-muted mb-8 max-w-md text-lg">Add your first course to begin organizing your study materials.</p>
                    <button onClick={() => setIsModalOpen(true)} className="btn btn-primary px-8">Create Course</button>
                </div>
            ) : (
                /* content */
                <div className={viewMode === 'grid' ? "grid-flexible" : "flex flex-col gap-4"}>
                    {filteredCourses.map(course => (
                        <div
                            key={course.id}
                            onClick={() => navigate(`/courses/${course.id}`)}
                            className={clsx(
                                "glass-panel group cursor-pointer border-transparent hover:border-gray-200",
                                viewMode === 'list' && "flex items-center justify-between pr-6"
                            )}
                            style={{ padding: 0, overflow: 'hidden' }}
                        >
                            {viewMode === 'grid' ? (
                                /* GRID CARD */
                                <>
                                    <div className="p-6 pb-8 relative h-full flex flex-col">
                                        {/* Color Tag Line */}
                                        <div
                                            className="absolute top-0 inset-x-0 h-1.5"
                                            style={{ backgroundColor: course.color }}
                                        />

                                        <div className="flex justify-between items-start mb-4 mt-2">
                                            <span
                                                className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide border"
                                                style={{
                                                    backgroundColor: 'white',
                                                    color: course.color,
                                                    borderColor: 'rgba(0,0,0,0.05)'
                                                }}
                                            >
                                                {course.code || 'CODE'}
                                            </span>

                                            <button
                                                onClick={(e) => { e.stopPropagation(); deleteCourse(course.id); }}
                                                className="text-muted hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-full hover:bg-black/5"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <h3 className="h2 mb-2 text-primary tracking-tight leading-tight line-clamp-2" style={{ fontSize: '1.4rem' }}>
                                            {course.title}
                                        </h3>

                                        <div className="flex items-center gap-2 text-muted text-sm font-medium mb-8">
                                            <LibraryBig size={14} className="opacity-50" />
                                            <span>{(course.topics?.length || 0)} Topics</span>
                                        </div>

                                        <div className="flex items-center text-sm font-medium justify-between mt-auto pt-4 border-t border-black/5">
                                            <span className="text-muted group-hover:text-primary transition-colors">See Details</span>
                                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-black/5 transition-colors" style={{ background: '#f5f5f7' }}>
                                                <ChevronRight size={16} color="gray" />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                /* LIST ROW */
                                <>
                                    <div className="p-4 flex items-center gap-6 relative flex-1">
                                        <div
                                            className="w-1.5 h-12 rounded-full"
                                            style={{ backgroundColor: course.color }}
                                        />

                                        <div className="flex-1">
                                            <div className="flex items-center gap-3">
                                                <h3 className="h3 mb-0 text-primary" style={{ fontSize: '1.1rem' }}>{course.title}</h3>
                                                <span className="text-xs font-semibold px-2 py-0.5 rounded text-muted border border-black/5 leading-none">{course.code}</span>
                                            </div>
                                            <p className="text-sm text-muted mt-0.5">{(course.topics?.length || 0)} Topics</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); deleteCourse(course.id); }}
                                            className="text-muted hover:text-red-500 p-2 rounded-full hover:bg-black/5 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                        <div className="text-muted group-hover:text-primary pr-4">
                                            <ChevronRight size={20} />
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Modal - Light Theme */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
                    <div className="glass-panel w-full max-w-md p-8 relative animate-in border-white shadow-float bg-white">
                        <h2 className="h2 mb-2">Create New Course</h2>
                        <p className="text-muted mb-8">Enter the details for your new subject.</p>

                        <form onSubmit={handleAddCourse} className="flex flex-col gap-5">
                            <div>
                                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Title</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g. Advanced Bio-Chem"
                                    value={newCourse.title}
                                    onChange={e => setNewCourse({ ...newCourse, title: e.target.value })}
                                    autoFocus
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-2">Course Code</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g. BIO302"
                                    value={newCourse.code}
                                    onChange={e => setNewCourse({ ...newCourse, code: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-muted uppercase tracking-wider mb-3">Color Label</label>
                                <div className="flex gap-3">
                                    {['#0071e3', '#af52de', '#34c759', '#ff9500', '#ff3b30', '#5ac8fa'].map(color => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() => setNewCourse({ ...newCourse, color })}
                                            className={clsx(
                                                "w-10 h-10 rounded-full transition-transform hover:scale-110 relative shadow-sm border border-white",
                                                newCourse.color === color ? "ring-2 ring-offset-2 ring-gray-300 scale-110" : ""
                                            )}
                                            style={{ backgroundColor: color }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-3 mt-6 justify-end">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="btn"
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary px-6">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
