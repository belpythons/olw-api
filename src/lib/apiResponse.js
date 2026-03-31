/**
 * Standardized API Response Helper
 *
 * Provides consistent response format across all endpoints:
 * {
 *   success: boolean,
 *   message: string,
 *   data: any | null,
 *   errors: array | null
 * }
 */

/**
 * Send a success response
 * @param {import('express').Response} res
 * @param {*} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code (default: 200)
 */
export const success = (res, data = null, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Send an error response
 * @param {import('express').Response} res
 * @param {string} message - Error message
 * @param {number} statusCode - HTTP status code (default: 500)
 * @param {Array|null} errors - Detailed error list
 */
export const error = (res, message = 'Internal Server Error', statusCode = 500, errors = null) => {
  const response = {
    success: false,
    message
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

/**
 * Send a validation error response (for express-validator)
 * @param {import('express').Response} res
 * @param {Array} errors - Validation errors from express-validator
 */
export const validationError = (res, errors) => {
  return res.status(422).json({
    success: false,
    message: 'Validation failed',
    errors: errors.map((err) => ({
      field: err.path,
      message: err.msg,
      value: err.value
    }))
  });
};
