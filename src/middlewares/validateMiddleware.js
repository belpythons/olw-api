import { validationResult } from 'express-validator';
import * as apiResponse from '../lib/apiResponse.js';

/**
 * Middleware that checks express-validator results.
 * Place this AFTER the validation chain in your route definition.
 *
 * Usage:
 *   router.post('/register', [...validationRules], validate, controller.register);
 */
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return apiResponse.validationError(res, errors.array());
  }

  next();
};
