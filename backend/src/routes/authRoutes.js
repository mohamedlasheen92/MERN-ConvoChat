import express from 'express'

const router = express.Router();


router.get('/signup', (req, res, next) => {
  res.send('Signup Endpoint')
})
router.get('/login', (req, res, next) => {
  res.send('Login Endpoint')
})

export default router