// models/teacherModel.js - Database queries for teachers table
const db = require('../config/db');

const TeacherModel = {
  // Create a teacher record linked to a user
  create: async ({ user_id, university_name, gender, year_joined }) => {
    const [result] = await db.execute(
      'INSERT INTO teachers (user_id, university_name, gender, year_joined) VALUES (?, ?, ?, ?)',
      [user_id, university_name, gender, year_joined]
    );
    return result.insertId;
  },

  // Get teacher record by user_id (for the logged-in user)
  findByUserId: async (user_id) => {
    const [rows] = await db.execute(
      'SELECT * FROM teachers WHERE user_id = ?',
      [user_id]
    );
    return rows[0];
  },

  // Get teacher along with their user info (JOIN query)
  findWithUserInfo: async (user_id) => {
    const [rows] = await db.execute(
      `SELECT 
        t.id AS teacher_id, t.university_name, t.gender, t.year_joined,
        u.id AS user_id, u.email, u.first_name, u.last_name
       FROM teachers t
       JOIN auth_user u ON t.user_id = u.id
       WHERE t.user_id = ?`,
      [user_id]
    );
    return rows[0];
  },
};

module.exports = TeacherModel;
