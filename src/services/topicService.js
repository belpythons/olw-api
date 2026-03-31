import { prisma } from '../lib/prisma.js';

/**
 * Get all topics for a roadmap
 */
export const getTopicsByRoadmap = async (roadmapId) => {
    return prisma.topic.findMany({
        where: { roadmapId: parseInt(roadmapId) },
        include: {
            _count: {
                select: { lessons: true }
            }
        },
        orderBy: { id: 'asc' }
    });
};

/**
 * Get topic by ID with lessons
 */
export const getTopicById = async (id) => {
    const topic = await prisma.topic.findUnique({
        where: { id: parseInt(id) },
        include: {
            roadmap: {
                select: { id: true, title: true }
            },
            lessons: {
                orderBy: { id: 'asc' }
            }
        }
    });

    if (!topic) {
        throw new Error('Topic not found');
    }

    return topic;
};

/**
 * Create topic (Admin only)
 */
export const createTopic = async (data) => {
    // Verify roadmap exists
    const roadmap = await prisma.roadmap.findUnique({
        where: { id: parseInt(data.roadmapId) }
    });

    if (!roadmap) {
        throw new Error('Roadmap not found');
    }

    return prisma.topic.create({
        data: {
            title: data.title,
            roadmapId: parseInt(data.roadmapId)
        }
    });
};

/**
 * Update topic (Admin only)
 */
export const updateTopic = async (id, data) => {
    const topic = await prisma.topic.findUnique({
        where: { id: parseInt(id) }
    });

    if (!topic) {
        throw new Error('Topic not found');
    }

    return prisma.topic.update({
        where: { id: parseInt(id) },
        data: { title: data.title }
    });
};

/**
 * Delete topic (Admin only)
 */
export const deleteTopic = async (id) => {
    const topic = await prisma.topic.findUnique({
        where: { id: parseInt(id) }
    });

    if (!topic) {
        throw new Error('Topic not found');
    }

    await prisma.topic.delete({
        where: { id: parseInt(id) }
    });

    return { message: 'Topic deleted successfully' };
};
