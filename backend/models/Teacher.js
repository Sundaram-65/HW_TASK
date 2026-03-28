// models/Teacher.js
// Handles all DB queries related to the teachers table

const db = require('../config/db');

const Teacher = {
  // Create a teacher record linked to a user
  create: async ({ user_id, university_name, gender, year_joined }) => {
    const [result] = await db.execute(
      'INSERT INTO teachers (user_id, university_name, gender, year_joined) VALUES (?, ?, ?, ?)',
      [user_id, university_name, gender, year_joined]
    );
    return result.insertId;
  },

  // Get teacher data joined with user data
  getAll: async () => {
    const [rows] = await db.execute(`
      SELECT 
        t.id AS teacher_id,
        t.university_name,
        t.gender,
        t.year_joined,
        u.id AS user_id,
        u.first_name,
        u.last_name,
        u.email
      FROM teachers t
      JOIN auth_user u ON t.user_id = u.id
    `);
    return rows;
  },

  // Get one teacher by user_id
  findByUserId: async (user_id) => {
    const [rows] = await db.execute(
      `SELECT t.*, u.first_name, u.last_name, u.email
       FROM teachers t
       JOIN auth_user u ON t.user_id = u.id
       WHERE t.user_id = ?`,
      [user_id]
    );
    return rows[0];
  },
};

module.exports = Teacher;
