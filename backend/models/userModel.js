// models/userModel.js - Database queries for auth_user table
const db = require('../config/db');

const UserModel = {
  // Find a user by email (used during login)
  findByEmail: async (email) => {
    const [rows] = await db.execute(
      'SELECT * FROM auth_user WHERE email = ?',
      [email]
    );
    return rows[0]; // Return first match or undefined
  },

  // Find a user by ID (used for protected routes)
  findById: async (id) => {
    const [rows] = await db.execute(
      'SELECT id, email, first_name, last_name, created_at FROM auth_user WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  // Create a new user and return the inserted ID
  create: async ({ email, first_name, last_name, password }) => {
    const [result] = await db.execute(
      'INSERT INTO auth_user (email, first_name, last_name, password) VALUES (?, ?, ?, ?)',
      [email, first_name, last_name, password]
    );
    return result.insertId;
  },
};

module.exports = UserModel;
