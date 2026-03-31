import { prisma } from '../lib/prisma.js';

/**
 * Global search - searches user's notes and public lesson titles
 * This powers the "Mengingat Diri" feature
 */
export const globalSearch = async (query, userId) => {
    if (!query || query.trim().length < 2) {
        throw new Error('Search query must be at least 2 characters');
    }

    const searchTerm = query.trim();

    // Search user's notes (private - only their own)
    const notesPromise = userId ? prisma.note.findMany({
        where: {
            userId: parseInt(userId),
            content: {
                contains: searchTerm
            }
        },
        include: {
            lesson: {
                select: {
                    id: true,
                    title: true,
                    topic: {
                        select: {
                            id: true,
                            title: true,
                            roadmap: {
                                select: { id: true, title: true }
                            }
                        }
                    }
                }
            }
        },
        orderBy: { createdAt: 'desc' },
        take: 20
    }) : Promise.resolve([]);

    // Search lesson titles (public)
    const lessonsPromise = prisma.lesson.findMany({
        where: {
            title: {
                contains: searchTerm
            }
        },
        include: {
            topic: {
                select: {
                    id: true,
                    title: true,
                    roadmap: {
                        select: { id: true, title: true }
                    }
                }
            }
        },
        orderBy: { title: 'asc' },
        take: 20
    });

    const [notes, lessons] = await Promise.all([notesPromise, lessonsPromise]);

    return {
        query: searchTerm,
        results: {
            notes: {
                count: notes.length,
                items: notes.map(note => ({
                    id: note.id,
                    type: 'note',
                    content: note.content,
                    lessonId: note.lesson.id,
                    lessonTitle: note.lesson.title,
                    topicTitle: note.lesson.topic.title,
                    roadmapTitle: note.lesson.topic.roadmap.title,
                    createdAt: note.createdAt
                }))
            },
            lessons: {
                count: lessons.length,
                items: lessons.map(lesson => ({
                    id: lesson.id,
                    type: 'lesson',
                    title: lesson.title,
                    videoUrl: lesson.videoUrl,
                    duration: lesson.duration,
                    topicId: lesson.topic.id,
                    topicTitle: lesson.topic.title,
                    roadmapId: lesson.topic.roadmap.id,
                    roadmapTitle: lesson.topic.roadmap.title
                }))
            }
        },
        totalCount: notes.length + lessons.length
    };
};
