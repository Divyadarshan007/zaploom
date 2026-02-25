/**
 * Error Response Helper
 */

const error = (res, message, statusCode = 500) => {
  return res.status(statusCode).json({ success: false, message });
};

module.exports = error;
