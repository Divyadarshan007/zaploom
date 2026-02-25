/**
 * Validation Error Response Helper
 */

const validationError = (res, message = 'Validation failed', errors = {}) => {
  return res.status(400).json({ success: false, message, errors });
};

module.exports = validationError;
