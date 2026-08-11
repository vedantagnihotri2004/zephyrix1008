import express from 'express';
import {
  signup,
  login,
  getCurrentUser,
  googleAuth,
  googleCallback,
  githubAuth,
  githubCallback,
} from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/me', getCurrentUser);
router.get('/google', googleAuth);
router.get('/google/callback', googleCallback);
router.get('/github', githubAuth);
router.get('/github/callback', githubCallback);

export default router;
