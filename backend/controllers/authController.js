// controllers/authController.js - Signup and Login logic
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');

const authController = {
  // POST /api/auth/signup
  signup: async (req, res) => {
    try {
      const { email, first_name, last_name, password } = req.body;

      // Basic validation
      if (!email || !first_name || !last_name || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
      }

      // Check if email already exists
      const existingUser = await UserModel.findByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: 'Email already registered.' });
      }

      // Hash password before saving (saltRounds = 10 is a good default)
      const hashedPassword = await bcrypt.hash(password, 10);

      // Save user to database
      const userId = await UserModel.create({
        email,
        first_name,
        last_name,
        password: hashedPassword,
      });

      return res.status(201).json({
        message: 'Signup successful!',
        userId,
      });
    } catch (err) {
      console.error('Signup error:', err);
      return res.status(500).json({ message: 'Server error during signup.' });
    }
  },

  // POST /api/auth/login
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
      }

      // Find user by email
      const user = await UserModel.findByEmail(email);
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      // Compare entered password with hashed password in DB
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      // Generate JWT token (expires in 1 day)
      const token = jwt.sign(
        { id: user.id, email: user.email }, // Payload
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
      );

      return res.status(200).json({
        message: 'Login successful!',
        token,
        user: {
          id: user.id,
          email: user.email,
          first_name: user.first_name,
          last_name: user.last_name,
        },
      });
    } catch (err) {
      console.error('Login error:', err);
      return res.status(500).json({ message: 'Server error during login.' });
    }
  },
};

module.exports = authController;
