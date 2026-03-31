import { prisma } from '../lib/prisma.js';

/**
 * Create a new submission
 */
export const create = async (userId, lessonId, fileUrl, note = null) => {
  // Verify the lesson exists
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
  });

  if (!lesson) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    throw err;
  }

  const submission = await prisma.submission.create({
    data: {
      userId,
      lessonId,
      fileUrl,
      note,
    },
    include: {
      lesson: {
        select: { id: true, title: true },
      },
    },
  });

  return submission;
};

/**
 * Get all submissions for the authenticated user
 */
export const getByUser = async (userId) => {
  const submissions = await prisma.submission.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    include: {
      lesson: {
        select: { id: true, title: true },
      },
    },
  });

  return submissions;
};

/**
 * Get all submissions for a specific lesson (admin)
 */
export const getByLesson = async (lessonId) => {
  const submissions = await prisma.submission.findMany({
    where: { lessonId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: { id: true, email: true },
      },
    },
  });

  return submissions;
};

/**
 * Get a single submission by ID
 */
export const getById = async (id) => {
  const submission = await prisma.submission.findUnique({
    where: { id },
    include: {
      user: {
        select: { id: true, email: true },
      },
      lesson: {
        select: { id: true, title: true },
      },
    },
  });

  if (!submission) {
    const err = new Error('Submission not found');
    err.statusCode = 404;
    throw err;
  }

  return submission;
};

/**
 * Update submission status (admin review)
 */
export const updateStatus = async (id, status) => {
  // Verify submission exists
  const existing = await prisma.submission.findUnique({
    where: { id },
  });

  if (!existing) {
    const err = new Error('Submission not found');
    err.statusCode = 404;
    throw err;
  }

  const submission = await prisma.submission.update({
    where: { id },
    data: {
      status,
      reviewedAt: new Date(),
    },
    include: {
      user: {
        select: { id: true, email: true },
      },
      lesson: {
        select: { id: true, title: true },
      },
    },
  });

  return submission;
};
