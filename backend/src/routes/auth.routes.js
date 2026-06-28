import express from 'express';
import authmiddleware from '../middleware/auth.middleware.js';
import authController from '../controllers/auth.controller.js';

const { register, login, logout, getMecontroller } = authController;

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/get-me', authmiddleware, getMecontroller);
router.post('/logout', logout);

export default router;