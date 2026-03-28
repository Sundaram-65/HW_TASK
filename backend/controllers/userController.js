// controllers/userController.js - User profile logic
const UserModel = require('../models/userModel');

const userController = {
  // GET /api/users/me - Protected route (requires JWT)
  getMe: async (req, res) => {
    try {
      // req.user.id comes from the decoded JWT token (set by middleware)
      const user = await UserModel.findById(req.user.id);
      if (!user) {
        return res.status(404).json({ message: 'User not found.' });
      }
      return res.status(200).json({ user });
    } catch (err) {
      console.error('Get user error:', err);
      return res.status(500).json({ message: 'Server error.' });
    }
  },
};

module.exports = userController;
