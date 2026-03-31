import { prisma } from '../lib/prisma.js';

/**
 * Get user's progress for a roadmap
 */
export const getProgressByRoadmap = async (userId, roadmapId) => {
    const roadmap = await prisma.roadmap.findUnique({
        where: { id: parseInt(roadmapId) },
        include: {
            topics: {
                include: {
                    lessons: {
                        select: { id: true }
                    }
                }
            }
        }
    });

    if (!roadmap) {
        throw new Error('Roadmap not found');
    }

    // Get all lesson IDs in this roadmap
    const lessonIds = roadmap.topics.flatMap(topic =>
        topic.lessons.map(lesson => lesson.id)
    );

    // Get user's completed lessons
    const completedProgress = await prisma.userProgress.findMany({
        where: {
            userId: parseInt(userId),
            lessonId: { in: lessonIds },
            isCompleted: true
        }
    });

    return {
        totalLessons: lessonIds.length,
        completedLessons: completedProgress.length,
        percentage: lessonIds.length > 0
            ? Math.round((completedProgress.length / lessonIds.length) * 100)
            : 0,
        completedLessonIds: completedProgress.map(p => p.lessonId)
    };
};

/**
 * Get all progress for a user
 */
export const getAllProgress = async (userId) => {
    return prisma.userProgress.findMany({
        where: { userId: parseInt(userId) },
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
        orderBy: { completedAt: 'desc' }
    });
};

/**
 * Mark lesson as completed
 */
export const markLessonComplete = async (userId, lessonId) => {
    // Verify lesson exists
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(lessonId) }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    return prisma.userProgress.upsert({
        where: {
            userId_lessonId: {
                userId: parseInt(userId),
                lessonId: parseInt(lessonId)
            }
        },
        update: {
            isCompleted: true,
            completedAt: new Date()
        },
        create: {
            userId: parseInt(userId),
            lessonId: parseInt(lessonId),
            isCompleted: true,
            completedAt: new Date()
        }
    });
};

/**
 * Mark lesson as incomplete
 */
export const markLessonIncomplete = async (userId, lessonId) => {
    const progress = await prisma.userProgress.findUnique({
        where: {
            userId_lessonId: {
                userId: parseInt(userId),
                lessonId: parseInt(lessonId)
            }
        }
    });

    if (!progress) {
        throw new Error('Progress not found');
    }

    return prisma.userProgress.update({
        where: {
            userId_lessonId: {
                userId: parseInt(userId),
                lessonId: parseInt(lessonId)
            }
        },
        data: {
            isCompleted: false,
            completedAt: null
        }
    });
};
