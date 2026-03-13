const router = require('express').Router();
const protect = require('../middleware/auth.middleware');
const { getProfile, updateProfile, deleteProfile } = require('../controllers/user.controller');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.delete('/profile', protect, deleteProfile);

module.exports = router;
