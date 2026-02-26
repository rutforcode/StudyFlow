
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Evaluation {
    id: string;
    title: string;
    weight: number; // Percentage
    score?: number; // Obtained score
    total?: number; // Max score
}


export interface Subtopic {
    id: string;
    title: string;
    completed: boolean;
}

export interface Topic {
    id: string;
    title: string;
    completed: boolean;
    subtopics: Subtopic[];
}

export interface Course {
    id: string;
    title: string;
    code: string;
    instructor?: string;
    color: string;
    schedule?: string;
    evaluations: Evaluation[];
    topics: Topic[];
}

interface CourseState {
    courses: Course[];
    addCourse: (course: Omit<Course, 'id' | 'topics'>) => void;
    updateCourse: (id: string, course: Partial<Course>) => void;
    deleteCourse: (id: string) => void;
    getCourse: (id: string) => Course | undefined;

    // Topic Actions
    addTopic: (courseId: string, title: string) => void;
    deleteTopic: (courseId: string, topicId: string) => void;
    toggleTopic: (courseId: string, topicId: string) => void;

    // Subtopic Actions
    addSubtopic: (courseId: string, topicId: string, title: string) => void;
    deleteSubtopic: (courseId: string, topicId: string, subtopicId: string) => void;
    toggleSubtopic: (courseId: string, topicId: string, subtopicId: string) => void;
}

export const useCourseStore = create<CourseState>()(
    persist(
        (set, get) => ({
            courses: [],
            addCourse: (course) => set((state) => ({
                courses: [...state.courses, { ...course, id: crypto.randomUUID(), evaluations: [], topics: [] }]
            })),
            updateCourse: (id, updatedCourse) => set((state) => ({
                courses: state.courses.map((c) => c.id === id ? { ...c, ...updatedCourse } : c)
            })),
            deleteCourse: (id) => set((state) => ({
                courses: state.courses.filter((c) => c.id !== id)
            })),
            getCourse: (id) => get().courses.find((c) => c.id === id),

            addTopic: (courseId, title) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? { ...course, topics: [...course.topics, { id: crypto.randomUUID(), title, completed: false, subtopics: [] }] }
                        : course
                )
            })),

            deleteTopic: (courseId, topicId) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? { ...course, topics: course.topics.filter(t => t.id !== topicId) }
                        : course
                )
            })),

            toggleTopic: (courseId, topicId) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? {
                            ...course,
                            topics: course.topics.map(t =>
                                t.id === topicId
                                    ? { ...t, completed: !t.completed }
                                    : t
                            )
                        }
                        : course
                )
            })),

            addSubtopic: (courseId, topicId, title) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? {
                            ...course,
                            topics: course.topics.map(t =>
                                t.id === topicId
                                    ? { ...t, subtopics: [...t.subtopics, { id: crypto.randomUUID(), title, completed: false }] }
                                    : t
                            )
                        }
                        : course
                )
            })),

            deleteSubtopic: (courseId, topicId, subtopicId) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? {
                            ...course,
                            topics: course.topics.map(t =>
                                t.id === topicId
                                    ? { ...t, subtopics: t.subtopics.filter(s => s.id !== subtopicId) }
                                    : t
                            )
                        }
                        : course
                )
            })),

            toggleSubtopic: (courseId, topicId, subtopicId) => set((state) => ({
                courses: state.courses.map(course =>
                    course.id === courseId
                        ? {
                            ...course,
                            topics: course.topics.map(t =>
                                t.id === topicId
                                    ? {
                                        ...t,
                                        subtopics: t.subtopics.map(s =>
                                            s.id === subtopicId ? { ...s, completed: !s.completed } : s
                                        )
                                    }
                                    : t
                            )
                        }
                        : course
                )
            })),
        }),
        {
            name: 'studyflow-courses',
        }
    )
);

