import { prisma } from '../lib/prisma.js';

/**
 * Get all roadmaps with topic count
 */
export const getAllRoadmaps = async () => {
    return prisma.roadmap.findMany({
        include: {
            _count: {
                select: { topics: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
};

/**
 * Get roadmap by ID with full nested data
 */
export const getRoadmapById = async (id) => {
    const roadmap = await prisma.roadmap.findUnique({
        where: { id: parseInt(id) },
        include: {
            topics: {
                orderBy: { id: 'asc' },
                include: {
                    lessons: {
                        orderBy: { id: 'asc' }
                    }
                }
            }
        }
    });

    if (!roadmap) {
        throw new Error('Roadmap not found');
    }

    return roadmap;
};

/**
 * Create a new roadmap (Admin only)
 */
export const createRoadmap = async (data) => {
    return prisma.roadmap.create({
        data: {
            title: data.title,
            description: data.description,
            coverImage: data.coverImage
        }
    });
};

/**
 * Update roadmap (Admin only)
 */
export const updateRoadmap = async (id, data) => {
    const roadmap = await prisma.roadmap.findUnique({
        where: { id: parseInt(id) }
    });

    if (!roadmap) {
        throw new Error('Roadmap not found');
    }

    return prisma.roadmap.update({
        where: { id: parseInt(id) },
        data: {
            title: data.title,
            description: data.description,
            coverImage: data.coverImage
        }
    });
};

/**
 * Delete roadmap (Admin only)
 */
export const deleteRoadmap = async (id) => {
    const roadmap = await prisma.roadmap.findUnique({
        where: { id: parseInt(id) }
    });

    if (!roadmap) {
        throw new Error('Roadmap not found');
    }

    await prisma.roadmap.delete({
        where: { id: parseInt(id) }
    });

    return { message: 'Roadmap deleted successfully' };
};
