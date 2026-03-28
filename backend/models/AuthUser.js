// models/AuthUser.js
// Handles all DB queries related to the auth_user table

const db = require('../config/db');

const AuthUser = {
  // Find a user by email
  findByEmail: async (email) => {
    const [rows] = await db.execute(
      'SELECT * FROM auth_user WHERE email = ?',
      [email]
    );
    return rows[0]; // Return first match or undefined
  },

  // Find a user by ID
  findById: async (id) => {
    const [rows] = await db.execute(
      'SELECT id, email, first_name, last_name, created_at FROM auth_user WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  // Create a new user, returns the inserted ID
  create: async ({ email, first_name, last_name, password }) => {
    const [result] = await db.execute(
      'INSERT INTO auth_user (email, first_name, last_name, password) VALUES (?, ?, ?, ?)',
      [email, first_name, last_name, password]
    );
    return result.insertId;
  },

  // Get all users (without passwords)
  getAll: async () => {
    const [rows] = await db.execute(
      'SELECT id, email, first_name, last_name, created_at FROM auth_user'
    );
    return rows;
  },
};

module.exports = AuthUser;
