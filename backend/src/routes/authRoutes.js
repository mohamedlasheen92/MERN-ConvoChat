import express from 'express'
import { signup, login, protectedRoute, updateProfile, logout } from '../services/userServices.js';
import { signupValidator, loginValidator } from '../utils/userValidator.js';
import { arcjetProtection } from '../middlewares/arcjetMiddleware.js';

const router = express.Router();

// router.use(arcjetProtection)
router.get('/test', (req, res, next) => res.status(200).json({ message: "Test Route" }))
router.post('/signup', signupValidator, signup)
router.post('/login', loginValidator, login)
router.post('/logout', logout)
router.post('/update-profile', protectedRoute, updateProfile)

export default router