import { Router } from 'express';
import * as searchController from '../controllers/searchController.js';
import { optionalAuthMiddleware } from '../middlewares/index.js';

export const router = Router();

// Search with optional auth - logged in users can search their notes too
router.get('/', optionalAuthMiddleware, searchController.search);
