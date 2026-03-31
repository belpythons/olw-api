import { prisma } from '../lib/prisma.js';

/**
 * Get all comments for a lesson
 */
export const getCommentsByLesson = async (lessonId) => {
    return prisma.comment.findMany({
        where: { lessonId: parseInt(lessonId) },
        include: {
            user: {
                select: { id: true, email: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    });
};

/**
 * Create a comment
 */
export const createComment = async (userId, lessonId, content) => {
    // Verify lesson exists
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(lessonId) }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    return prisma.comment.create({
        data: {
            userId: parseInt(userId),
            lessonId: parseInt(lessonId),
            content
        },
        include: {
            user: {
                select: { id: true, email: true }
            }
        }
    });
};

/**
 * Update a comment
 */
export const updateComment = async (commentId, userId, content) => {
    const comment = await prisma.comment.findUnique({
        where: { id: parseInt(commentId) }
    });

    if (!comment) {
        throw new Error('Comment not found');
    }

    // Check ownership
    if (comment.userId !== parseInt(userId)) {
        throw new Error('Not authorized to update this comment');
    }

    return prisma.comment.update({
        where: { id: parseInt(commentId) },
        data: { content }
    });
};

/**
 * Delete a comment (owner or admin)
 */
export const deleteComment = async (commentId, userId, isAdmin = false) => {
    const comment = await prisma.comment.findUnique({
        where: { id: parseInt(commentId) }
    });

    if (!comment) {
        throw new Error('Comment not found');
    }

    // Check ownership or admin
    if (comment.userId !== parseInt(userId) && !isAdmin) {
        throw new Error('Not authorized to delete this comment');
    }

    await prisma.comment.delete({
        where: { id: parseInt(commentId) }
    });

    return { message: 'Comment deleted successfully' };
};
