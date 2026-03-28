// controllers/teacherController.js - Teacher CRUD logic
const db = require('../config/db');
const UserModel = require('../models/userModel');
const TeacherModel = require('../models/teacherModel');
const bcrypt = require('bcryptjs');

const teacherController = {
  // POST /api/teachers/create
  // Inserts data into BOTH auth_user and teachers tables (with transaction)
  createTeacherWithUser: async (req, res) => {
    const conn = await db.getConnection(); // Get a connection for transaction
    try {
      const {
        email, first_name, last_name, password,
        university_name, gender, year_joined,
      } = req.body;

      // Validate all required fields
      if (!email || !first_name || !last_name || !password ||
          !university_name || !gender || !year_joined) {
        return res.status(400).json({ message: 'All fields are required.' });
      }

      // Check if email already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: 'Email already registered.' });
      }

      // Start transaction - ensures both inserts succeed or both fail
      await conn.beginTransaction();

      // Step 1: Insert into auth_user
      const hashedPassword = await bcrypt.hash(password, 10);
      const [userResult] = await conn.execute(
        'INSERT INTO auth_user (email, first_name, last_name, password) VALUES (?, ?, ?, ?)',
        [email, first_name, last_name, hashedPassword]
      );
      const userId = userResult.insertId;

      // Step 2: Insert into teachers using the new user's ID
      const [teacherResult] = await conn.execute(
        'INSERT INTO teachers (user_id, university_name, gender, year_joined) VALUES (?, ?, ?, ?)',
        [userId, university_name, gender, year_joined]
      );

      // Commit the transaction
      await conn.commit();

      return res.status(201).json({
        message: 'Teacher and user created successfully!',
        userId,
        teacherId: teacherResult.insertId,
      });
    } catch (err) {
      await conn.rollback(); // Undo changes if anything failed
      console.error('Create teacher error:', err);
      return res.status(500).json({ message: 'Server error while creating teacher.' });
    } finally {
      conn.release(); // Always release the connection back to pool
    }
  },

  // GET /api/teachers/me - Protected route (requires JWT)
  getMyTeacherData: async (req, res) => {
    try {
      // req.user is set by the JWT middleware
      const teacher = await TeacherModel.findWithUserInfo(req.user.id);
      if (!teacher) {
        return res.status(404).json({ message: 'Teacher profile not found.' });
      }
      return res.status(200).json({ teacher });
    } catch (err) {
      console.error('Get teacher error:', err);
      return res.status(500).json({ message: 'Server error.' });
    }
  },
};

module.exports = teacherController;
