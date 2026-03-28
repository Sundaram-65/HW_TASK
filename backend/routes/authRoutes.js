// routes/authRoutes.js - Auth endpoints (public)
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/signup', authController.signup); // POST /api/auth/signup
router.post('/login', authController.login);   // POST /api/auth/login

module.exports = router;
