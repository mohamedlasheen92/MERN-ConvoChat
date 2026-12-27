import express from 'express'
import { signup } from '../services/userServices.js';
import { signupValidator } from '../utils/userValidator.js';

const router = express.Router();


router.post('/signup', signupValidator, signup)
router.get('/login', (req, res, next) => {
  res.send('Login Endpoint')
})

export default router