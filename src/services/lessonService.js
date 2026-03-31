import { prisma } from '../lib/prisma.js';

/**
 * Get all lessons for a topic
 */
export const getLessonsByTopic = async (topicId) => {
    return prisma.lesson.findMany({
        where: { topicId: parseInt(topicId) },
        orderBy: { id: 'asc' }
    });
};

/**
 * Get lesson by ID with full details
 */
export const getLessonById = async (id) => {
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(id) },
        include: {
            topic: {
                include: {
                    roadmap: {
                        select: { id: true, title: true }
                    }
                }
            }
        }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    return lesson;
};

/**
 * Get lesson with user-specific data (progress, notes, comments)
 */
export const getLessonWithUserData = async (id, userId) => {
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(id) },
        include: {
            topic: {
                include: {
                    roadmap: {
                        select: { id: true, title: true }
                    }
                }
            },
            comments: {
                include: {
                    user: {
                        select: { id: true, email: true }
                    }
                },
                orderBy: { createdAt: 'desc' }
            }
        }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    // Get user-specific data if userId provided
    let userProgress = null;
    let userNotes = [];

    if (userId) {
        userProgress = await prisma.userProgress.findUnique({
            where: {
                userId_lessonId: {
                    userId: parseInt(userId),
                    lessonId: parseInt(id)
                }
            }
        });

        userNotes = await prisma.note.findMany({
            where: {
                userId: parseInt(userId),
                lessonId: parseInt(id)
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    return {
        ...lesson,
        userProgress,
        userNotes
    };
};

/**
 * Create lesson (Admin only)
 */
export const createLesson = async (data) => {
    // Verify topic exists
    const topic = await prisma.topic.findUnique({
        where: { id: parseInt(data.topicId) }
    });

    if (!topic) {
        throw new Error('Topic not found');
    }

    return prisma.lesson.create({
        data: {
            title: data.title,
            videoUrl: data.videoUrl,
            duration: data.duration ? parseInt(data.duration) : null,
            topicId: parseInt(data.topicId)
        }
    });
};

/**
 * Update lesson (Admin only)
 */
export const updateLesson = async (id, data) => {
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(id) }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    return prisma.lesson.update({
        where: { id: parseInt(id) },
        data: {
            title: data.title,
            videoUrl: data.videoUrl,
            duration: data.duration ? parseInt(data.duration) : undefined
        }
    });
};

/**
 * Delete lesson (Admin only)
 */
export const deleteLesson = async (id) => {
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(id) }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    await prisma.lesson.delete({
        where: { id: parseInt(id) }
    });

    return { message: 'Lesson deleted successfully' };
};
