import { prisma } from '../lib/prisma.js';

/**
 * Get all notes for a user
 */
export const getUserNotes = async (userId) => {
    return prisma.note.findMany({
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
        orderBy: { createdAt: 'desc' }
    });
};

/**
 * Get notes for a specific lesson
 */
export const getNotesByLesson = async (userId, lessonId) => {
    return prisma.note.findMany({
        where: {
            userId: parseInt(userId),
            lessonId: parseInt(lessonId)
        },
        orderBy: { createdAt: 'desc' }
    });
};

/**
 * Create a new note
 */
export const createNote = async (userId, lessonId, content) => {
    // Verify lesson exists
    const lesson = await prisma.lesson.findUnique({
        where: { id: parseInt(lessonId) }
    });

    if (!lesson) {
        throw new Error('Lesson not found');
    }

    return prisma.note.create({
        data: {
            userId: parseInt(userId),
            lessonId: parseInt(lessonId),
            content
        },
        include: {
            lesson: {
                select: { id: true, title: true }
            }
        }
    });
};

/**
 * Update a note
 */
export const updateNote = async (noteId, userId, content) => {
    const note = await prisma.note.findUnique({
        where: { id: parseInt(noteId) }
    });

    if (!note) {
        throw new Error('Note not found');
    }

    // Check ownership
    if (note.userId !== parseInt(userId)) {
        throw new Error('Not authorized to update this note');
    }

    return prisma.note.update({
        where: { id: parseInt(noteId) },
        data: { content }
    });
};

/**
 * Delete a note
 */
export const deleteNote = async (noteId, userId) => {
    const note = await prisma.note.findUnique({
        where: { id: parseInt(noteId) }
    });

    if (!note) {
        throw new Error('Note not found');
    }

    // Check ownership
    if (note.userId !== parseInt(userId)) {
        throw new Error('Not authorized to delete this note');
    }

    await prisma.note.delete({
        where: { id: parseInt(noteId) }
    });

    return { message: 'Note deleted successfully' };
};
