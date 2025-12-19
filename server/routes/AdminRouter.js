const Router = require('express');
const AdminController = require('../controllers/AdminController');
const authMiddleware = require('../middleware/authMiddleware');

const router = new Router();

router.post('/registration', AdminController.registration);
router.post('/login', AdminController.login);
router.get('/auth', authMiddleware, AdminController.check);
router.get('/verify/:token', AdminController.verify);
router.post('/forgot_password', AdminController.forgotPassword)
router.post('/reset_password/:token', AdminController.resetPassword);

module.exports = router;