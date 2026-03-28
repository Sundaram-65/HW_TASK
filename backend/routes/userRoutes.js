// routes/userRoutes.js - User profile endpoints
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware');

// Protected: Get logged-in user's auth_user data
router.get('/me', verifyToken, userController.getMe);

module.exports = router;
