/**
 * Unauthenticated Response Helper
 */

const unauthenticated = (res, message = 'Unauthorized. Please login to continue.') => {
  return res.status(401).json({ success: false, message });
};

module.exports = unauthenticated;
