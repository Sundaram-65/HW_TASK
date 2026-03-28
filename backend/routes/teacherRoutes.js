// routes/teacherRoutes.js - Teacher endpoints
const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const verifyToken = require('../middleware/authMiddleware');

// Public: Create teacher + user in one request
router.post('/create', teacherController.createTeacherWithUser);

// Protected: Get logged-in user's teacher data
router.get('/me', verifyToken, teacherController.getMyTeacherData);

module.exports = router;
