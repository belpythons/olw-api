import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';
import { JWT_SECRET } from '../middlewares/authMiddleware.js';

const SALT_ROUNDS = 10;

/**
 * Register a new user
 */
export const register = async (email, password, role = 'USER') => {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
        where: { email }
    });

    if (existingUser) {
        throw new Error('Email already registered');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Create user
    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            role
        },
        select: {
            id: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

    // Generate token
    const token = generateToken(user);

    return { user, token };
};

/**
 * Login user
 */
export const login = async (email, password) => {
    // Find user
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        throw new Error('Invalid email or password');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
        throw new Error('Invalid email or password');
    }

    // Generate token
    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
    });

    return {
        user: {
            id: user.id,
            email: user.email,
            role: user.role
        },
        token
    };
};

/**
 * Get user profile
 */
export const getProfile = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            role: true,
            createdAt: true,
            _count: {
                select: {
                    progress: true,
                    notes: true,
                    comments: true
                }
            }
        }
    });

    if (!user) {
        throw new Error('User not found');
    }

    return user;
};

/**
 * Generate JWT token
 */
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            email: user.email,
            role: user.role
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
};
