/**
 * Admin Auth Guard - JWT verification for admin routes
 */

const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const { unauthenticated, error } = require('../response');
const Admin = require('../../models/Admin.model');

const adminAuthGuard = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return unauthenticated(res, 'Access denied. No token provided.');
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, env.JWT_SECRET);

    // Check if admin still exists and is active
    const admin = await Admin.findById(decoded.id);
    if (!admin) return unauthenticated(res, 'Admin not found');
    if (!admin.isActive) return unauthenticated(res, 'Your account has been deactivated');

    req.adminId = decoded.id;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return unauthenticated(res, 'Token expired');
    }
    return unauthenticated(res, 'Invalid token');
  }
};

module.exports = adminAuthGuard;
