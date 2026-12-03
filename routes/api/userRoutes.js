import express from 'express';
import User from '../../models/User.js';
import { signToken } from '../../utils/auth.js';

const router = express.Router();

// POST /api/users/register
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body ?? {};
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Username, email, and password are required.' });
  }
  if (await User.exists({ email: String(email).toLowerCase().trim() })) {
    return res.status(400).json({ message: 'A user with that email already exists.' });
  }
  const user = await User.create({ username, email, password }); // pre-save hook hashes it
  res.status(201).json(user);
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required.' });
  }
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  // Same message either way, so attackers can't tell which part was wrong
  if (!user || !(await user.isCorrectPassword(password))) {
    return res.status(400).json({ message: 'Incorrect email or password.' });
  }
  res.json({ token: signToken(user), user });
});

export default router;
